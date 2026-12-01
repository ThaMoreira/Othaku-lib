import { supabase } from './supabaseClient'
import type { LibraryItem } from '../types/media'

function requireAuthenticatedUser(userId?: string) {
  if (!supabase) throw new Error('Supabase não está configurado.')
  if (!userId) throw new Error('Você precisa entrar na sua conta para acessar a biblioteca.')
}

export async function loadLibrary(userId?: string): Promise<LibraryItem[]> {
  requireAuthenticatedUser(userId)
  const { data, error } = await supabase!
    .from('library_items')
    .select('*')
    .eq('user_id', userId!)
    .order('created_at', { ascending: false })
  if (error) throw error
  return (data ?? []) as LibraryItem[]
}

export async function saveLibraryItem(item: LibraryItem, userId?: string): Promise<LibraryItem[]> {
  requireAuthenticatedUser(userId)
  const { id: _localId, ...fields } = item
  const { error } = await supabase!
    .from('library_items')
    .upsert(
      { ...fields, user_id: userId },
      { onConflict: 'user_id,kind,mal_id' },
    )
  if (error) throw error
  return loadLibrary(userId)
}

export async function deleteLibraryItem(item: LibraryItem, userId?: string): Promise<LibraryItem[]> {
  requireAuthenticatedUser(userId)
  const { error } = await supabase!
    .from('library_items')
    .delete()
    .eq('user_id', userId!)
    .eq('kind', item.kind)
    .eq('mal_id', item.mal_id)
  if (error) throw error
  return loadLibrary(userId)
}
