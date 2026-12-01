import type { LibraryItem, MediaKind } from '../types/media'

const ANILIST_URL = 'https://graphql.anilist.co'
const REQUEST_TIMEOUT_MS = 8_000

const SEARCH_MEDIA_QUERY = `
  query SearchMedia($search: String!, $type: MediaType!) {
    Page(page: 1, perPage: 12) {
      media(search: $search, type: $type, isAdult: false, sort: SEARCH_MATCH) {
        id
        idMal
        title { romaji english native }
        coverImage { extraLarge large }
        description(asHtml: false)
        episodes
        chapters
        volumes
        averageScore
        seasonYear
        startDate { year }
        genres
      }
    }
  }
`

interface AniListEntry {
  id: number
  idMal: number | null
  title?: { romaji?: string | null; english?: string | null; native?: string | null }
  coverImage?: { extraLarge?: string | null; large?: string | null }
  description?: string | null
  episodes?: number | null
  chapters?: number | null
  volumes?: number | null
  averageScore?: number | null
  seasonYear?: number | null
  startDate?: { year?: number | null }
  genres?: string[]
}

function mapCatalogEntry(entry: AniListEntry, kind: MediaKind): LibraryItem {
  // Mantemos mal_id no modelo local/banco para não exigir migração agora.
  // Quando o MAL ID não existe, usamos o ID interno da AniList como identificador estável.
  const catalogId = entry.idMal ?? entry.id
  return {
    id: `${kind}-${catalogId}`,
    mal_id: catalogId,
    kind,
    title: entry.title?.english || entry.title?.romaji || entry.title?.native || 'Título não informado',
    title_japanese: entry.title?.native ?? undefined,
    image: entry.coverImage?.extraLarge ?? entry.coverImage?.large ?? '',
    synopsis: entry.description ?? '',
    total_count: kind === 'anime' ? entry.episodes ?? null : entry.volumes ?? null,
    progress: 0,
    status: 'Quero consumir',
    score: entry.averageScore == null ? null : Math.round((entry.averageScore / 10) * 10) / 10,
    year: entry.seasonYear ?? entry.startDate?.year ?? null,
    genres: entry.genres ?? [],
  }
}

export async function searchCatalog(kind: MediaKind, rawQuery: string): Promise<LibraryItem[]> {
  const search = rawQuery.trim()
  if (!search) return []

  const controller = new AbortController()
  const timeout = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)

  try {
    const response = await fetch(ANILIST_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        query: SEARCH_MEDIA_QUERY,
        variables: { search, type: kind === 'anime' ? 'ANIME' : 'MANGA' },
      }),
      signal: controller.signal,
    })

    const payload = await response.json().catch(() => null)

    if (response.status === 429) {
      const resetAt = response.headers.get('X-RateLimit-Reset')
      throw new Error(resetAt
        ? `O catálogo recebeu muitas pesquisas. Tente novamente após ${new Date(Number(resetAt) * 1000).toLocaleTimeString()}.`
        : 'O catálogo recebeu muitas pesquisas. Aguarde um minuto e tente novamente.')
    }

    if (!response.ok) {
      throw new Error(`O catálogo respondeu com erro (${response.status}). Tente novamente em instantes.`)
    }

    if (payload?.errors?.length) {
      throw new Error(payload.errors[0]?.message || 'A AniList não conseguiu concluir a pesquisa.')
    }

    const entries = payload?.data?.Page?.media
    if (!Array.isArray(entries)) {
      throw new Error('O catálogo retornou uma resposta inesperada.')
    }

    return entries.map((entry: AniListEntry) => mapCatalogEntry(entry, kind))
  } catch (error) {
    if (error instanceof Error && error.name === 'AbortError') {
      throw new Error('A pesquisa excedeu 8 segundos. Tente novamente ou pesquise outro título.')
    }
    if (error instanceof TypeError) {
      throw new Error('Não foi possível conectar à AniList. Verifique sua internet e tente novamente.')
    }
    throw error instanceof Error ? error : new Error('Ocorreu um erro inesperado na pesquisa.')
  } finally {
    window.clearTimeout(timeout)
  }
}
