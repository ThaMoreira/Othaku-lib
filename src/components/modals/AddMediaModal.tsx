import { useState } from 'react'
import type { FormEvent } from 'react'
import { BookOpen, Compass, Plus, Search, Tv, X } from 'lucide-react'
import { useCatalogSearch } from '../../hooks/useCatalogSearch'
import type { LibraryItem, MediaStatus } from '../../types/media'

interface Props {
  open: boolean
  busy: boolean
  onClose: () => void
  onAdd: (item: LibraryItem, progress: number, status: MediaStatus) => Promise<void>
}

export function AddMediaModal({ open, busy, onClose, onAdd }: Props) {
  const catalog = useCatalogSearch()
  const [selected, setSelected] = useState<LibraryItem | null>(null)
  const [progress, setProgress] = useState('0')
  const [status, setStatus] = useState<MediaStatus>('Quero consumir')
  if (!open) return null

  function close() {
    catalog.reset()
    setSelected(null)
    setProgress('0')
    setStatus('Quero consumir')
    onClose()
  }

  async function submitSearch(event: FormEvent) {
    event.preventDefault()
    await catalog.search()
  }

  async function submitAdd() {
    if (!selected) return
    await onAdd(selected, Math.max(0, Number(progress) || 0), status)
    setSelected(null)
    catalog.reset()
  }

  return <div className="modal-backdrop" onMouseDown={event => { if (event.target === event.currentTarget) close() }}>
    <div className="modal add-modal">
      <div className="modal-head"><div><span className="eyebrow">SUA COLEÇÃO CRESCENDO</span><h2>{selected ? 'Adicionar à biblioteca' : 'Descobrir uma obra'}</h2></div><button className="icon-btn" onClick={close}><X size={20}/></button></div>
      {!selected ? <>
        <div className="kind-switch"><button className={catalog.kind === 'anime' ? 'selected' : ''} onClick={() => catalog.setKind('anime')}><Tv size={16}/> Anime</button><button className={catalog.kind === 'manga' ? 'selected' : ''} onClick={() => catalog.setKind('manga')}><BookOpen size={16}/> Mangá</button></div>
        <form className="catalog-search" onSubmit={submitSearch}><Search size={18}/><input autoFocus value={catalog.searchQuery} onChange={event => catalog.setSearchQuery(event.target.value)} placeholder={`Digite o nome do ${catalog.kind === 'anime' ? 'anime' : 'mangá'}...`}/><button disabled={catalog.searching || !catalog.searchQuery.trim()}>{catalog.searching ? 'Buscando...' : 'Buscar'}</button></form>
        <p className="api-hint">Pesquisa no catálogo AniList. Os dados são preenchidos automaticamente quando disponíveis.</p>
        {catalog.searching && <div className="search-state"><span className="loading-spinner"/> Consultando o catálogo...</div>}
        {catalog.error && <div className="error-msg" role="alert">{catalog.error}{catalog.hasSearched && <button className="retry-button" onClick={catalog.search} disabled={catalog.searching}>Tentar novamente</button>}</div>}
        <div className="search-results">{catalog.results.map(item => <button className="result-row" key={item.id} onClick={() => { setSelected(item); setProgress('0'); setStatus('Quero consumir') }}><img src={item.image} alt={`Capa de ${item.title}`}/><span className="result-copy"><strong>{item.title}</strong><small>{item.year ?? 'Ano não informado'} · {item.total_count ?? 'Quantidade não informada'} {catalog.kind === 'anime' ? 'episódios' : 'volumes'}</small><small>{item.genres?.slice(0, 3).join(' · ')}</small></span><Plus size={18}/></button>)}{!catalog.searching && !catalog.results.length && !catalog.error && <div className="search-empty"><Compass size={26}/><strong>Encontre sua próxima história</strong><span>Pesquise pelo título para preencher os dados automaticamente.</span></div>}</div>
      </> : <>
        <div className="selected-work"><img src={selected.image} alt={`Capa de ${selected.title}`}/><div><span className="type-tag">{selected.kind === 'anime' ? 'ANIME' : 'MANGÁ'}</span><h3>{selected.title}</h3><p>{selected.year ?? 'Ano desconhecido'} · {selected.total_count ?? 'Total desconhecido'} {selected.kind === 'anime' ? 'episódios' : 'volumes'}</p><div className="genre-list">{selected.genres?.slice(0, 3).map(genre => <span key={genre}>{genre}</span>)}</div></div></div>
        <label className="field-label">Seu progresso ({selected.kind === 'anime' ? 'episódios' : 'volumes'})<input type="number" min="0" max={selected.total_count ?? undefined} value={progress} onChange={event => setProgress(event.target.value)}/></label>
        <label className="field-label">Status<select value={status} onChange={event => setStatus(event.target.value as MediaStatus)}><option>Quero consumir</option><option>Em andamento</option><option>Concluído</option><option>Pausado</option></select></label>
        <div className="modal-actions"><button className="outline-button" onClick={() => setSelected(null)}>Voltar</button><button className="add-button" disabled={busy} onClick={submitAdd}>{busy ? 'Salvando...' : 'Adicionar à biblioteca'} <Plus size={16}/></button></div>
      </>}
    </div>
  </div>
}
