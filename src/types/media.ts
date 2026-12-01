export type MediaKind = 'anime' | 'manga'
export type MediaStatus = 'Quero consumir' | 'Em andamento' | 'Concluído' | 'Pausado'

export interface LibraryItem {
  id: string
  user_id?: string
  mal_id: number
  kind: MediaKind
  title: string
  title_japanese?: string
  image: string
  synopsis?: string
  total_count: number | null
  progress: number
  status: MediaStatus
  score: number | null
  year?: number | null
  genres?: string[]
}

export type AppView = 'dashboard' | 'anime' | 'manga' | 'list' | 'stats'
