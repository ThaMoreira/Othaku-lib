import { useMemo, useState } from 'react'
import { ChevronDown, Filter, Search } from 'lucide-react'
import { EmptyState } from '../../components/common/EmptyState'
import { LibraryCard } from '../../components/common/MediaCards'
import { PageHeading } from '../../components/common/PageHeading'
import type { AppView, LibraryItem, MediaStatus } from '../../types/media'

interface Props {
  view: Exclude<AppView, 'dashboard' | 'stats'>
  items: LibraryItem[]
  onAdd: () => void
  onUpdate: (item: LibraryItem, changes: Partial<LibraryItem>) => void
  onDelete: (item: LibraryItem) => void
}

export function LibraryPage({ view, items, onAdd, onUpdate, onDelete }: Props) {
  const [libraryQuery, setLibraryQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('Todos')
  const filteredItems = useMemo(() => items.filter(item => {
    const matchesKind = view === 'anime' ? item.kind === 'anime' : view === 'manga' ? item.kind === 'manga' : true
    const matchesSearch = item.title.toLowerCase().includes(libraryQuery.toLowerCase())
    const matchesStatus = view === 'list' || statusFilter === 'Todos' || item.status === statusFilter
    const matchesWishlist = view !== 'list' || item.status === 'Quero consumir'
    return matchesKind && matchesSearch && matchesStatus && matchesWishlist
  }), [items, view, libraryQuery, statusFilter])

  const title = view === 'anime' ? 'Meus animes' : view === 'manga' ? 'Meus mangás' : 'Minha lista'
  const subtitle = view === 'anime'
    ? 'Todos os animes que fazem parte da sua jornada.'
    : view === 'manga'
      ? 'Sua coleção de mangás, volume por volume.'
      : 'Obras que você quer assistir ou começar a ler. Quando mudar o status para “Em andamento”, elas passam para sua biblioteca em acompanhamento.'

  return <>
    <PageHeading title={title} subtitle={subtitle}/>
    <div className="collection-toolbar"><div className="collection-search"><Search size={17}/><input value={libraryQuery} onChange={event => setLibraryQuery(event.target.value)} placeholder="Buscar na sua biblioteca..."/></div>{view !== 'list' && <div className="filter-wrap"><Filter size={16}/><select value={statusFilter} onChange={event => setStatusFilter(event.target.value)}><option>Todos</option><option>Quero consumir</option><option>Em andamento</option><option>Concluído</option><option>Pausado</option></select><ChevronDown size={14}/></div>}<button className="add-button" onClick={onAdd}><span>＋</span><span>Adicionar</span></button></div>
    {filteredItems.length ? <div className="library-grid">{filteredItems.map(item => <LibraryCard key={item.id} item={item} onProgress={value => onUpdate(item, { progress: value })} onStatus={value => onUpdate(item, { status: value as MediaStatus })} onDelete={() => onDelete(item)}/>)}</div> : <EmptyState onAdd={onAdd} text={view === 'list' ? 'Sua lista de desejos está vazia. Adicione uma obra e mantenha o status “Quero consumir” para encontrá-la aqui.' : 'Nenhuma obra encontrada por aqui. Que tal adicionar a primeira?'}/>}
  </>
}
