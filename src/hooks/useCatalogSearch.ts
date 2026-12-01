import { useState } from 'react'
import { searchCatalog } from '../services/catalogService'
import type { LibraryItem, MediaKind } from '../types/media'

export function useCatalogSearch() {
  const [searchQuery, setSearchQuery] = useState('')
  const [kind, setKind] = useState<MediaKind>('anime')
  const [results, setResults] = useState<LibraryItem[]>([])
  const [searching, setSearching] = useState(false)
  const [error, setError] = useState('')
  const [hasSearched, setHasSearched] = useState(false)

  async function search() {
    if (!searchQuery.trim() || searching) return
    setSearching(true)
    setError('')
    setResults([])
    setHasSearched(true)
    try {
      const data = await searchCatalog(kind, searchQuery)
      setResults(data)
      if (!data.length) setError('Nenhuma obra encontrada. Confira a escrita ou tente outro título.')
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Ocorreu um erro inesperado na pesquisa.')
    } finally {
      setSearching(false)
    }
  }

  function changeKind(nextKind: MediaKind) {
    setKind(nextKind)
    setResults([])
    setError('')
    setHasSearched(false)
  }

  function reset() {
    setSearchQuery('')
    setResults([])
    setError('')
    setHasSearched(false)
    setSearching(false)
  }

  return { searchQuery, setSearchQuery, kind, setKind: changeKind, results, searching, error, hasSearched, search, reset }
}
