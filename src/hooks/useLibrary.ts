import { useCallback, useEffect, useState } from 'react'
import { deleteLibraryItem, loadLibrary, saveLibraryItem } from '../services/libraryService'
import { supabase } from '../services/supabaseClient'
import type { LibraryItem } from '../types/media'

export function useLibrary(userId?: string) {
  const [items, setItems] = useState<LibraryItem[]>([])
  const [loadingLibrary, setLoadingLibrary] = useState(true)

  const refresh = useCallback(async () => {
    setLoadingLibrary(true)
    try {
      if (!supabase || !userId) {
        setItems([])
      } else {
        setItems(await loadLibrary(userId))
      }
    } finally {
      setLoadingLibrary(false)
    }
  }, [userId])

  useEffect(() => {
    let active = true
    setLoadingLibrary(true)
    const initialLoad = !supabase || !userId ? Promise.resolve([] as LibraryItem[]) : loadLibrary(userId)
    initialLoad
      .then(data => { if (active) setItems(data) })
      .catch(() => { if (active) setItems([]) })
      .finally(() => { if (active) setLoadingLibrary(false) })
    return () => { active = false }
  }, [userId])

  const save = async (item: LibraryItem) => setItems(await saveLibraryItem(item, userId))
  const remove = async (item: LibraryItem) => setItems(await deleteLibraryItem(item, userId))
  return { items, setItems, loadingLibrary, refresh, save, remove }
}
