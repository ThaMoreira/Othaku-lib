import { ChevronDown, Star, X } from 'lucide-react'
import type { LibraryItem, MediaStatus } from '../../types/media'

export function ContinueCard({ item, onClick }: { item: LibraryItem; onClick: () => void }) {
  const total = item.total_count
  const pct = total ? Math.min(100, item.progress / total * 100) : 0
  return <button className="continue-card" onClick={onClick}><img src={item.image} alt={item.title}/><div className="continue-info"><span className="type-tag">{item.kind === 'anime' ? 'ANIME' : 'MANGÁ'}</span><strong>{item.title}</strong><small>{item.kind === 'anime' ? 'Episódio' : 'Volume'} {item.progress}{total ? ` de ${total}` : ''}</small><div className="progress-track"><i style={{ width: total ? `${pct}%` : '38%' }}/></div></div><span className="continue-arrow">↗</span></button>
}

export function PosterCard({ item, onClick }: { item: LibraryItem; onClick: () => void }) {
  return <button className="poster-card" onClick={onClick}><div className="poster-image"><img src={item.image} alt={item.title}/><span className="poster-kind">{item.kind === 'anime' ? 'ANIME' : 'MANGÁ'}</span><span className="poster-score"><Star size={11} fill="currentColor"/> {item.score ?? '—'}</span></div><strong>{item.title}</strong><small>{item.status}</small></button>
}

interface LibraryCardProps {
  item: LibraryItem
  onProgress: (value: number) => void
  onStatus: (value: MediaStatus) => void
  onDelete: () => void
}
export function LibraryCard({ item, onProgress, onStatus, onDelete }: LibraryCardProps) {
  const unit = item.kind === 'anime' ? 'episódios' : 'volumes'
  const percentage = item.total_count ? Math.min(100, item.progress / item.total_count * 100) : item.status === 'Concluído' ? 100 : 25
  return <article className="library-card"><div className="library-cover"><img src={item.image} alt={item.title}/><span className="poster-kind">{item.kind === 'anime' ? 'ANIME' : 'MANGÁ'}</span><span className="poster-score"><Star size={11} fill="currentColor"/> {item.score ?? '—'}</span></div><div className="library-card-body"><div className="library-title-row"><h3>{item.title}</h3><button className="icon-btn delete-btn" title="Remover" onClick={onDelete}><X size={16}/></button></div><p>{item.year ?? 'Ano não informado'} · {item.total_count ?? 'Total desconhecido'} {unit}</p><div className="status-select-wrap"><select value={item.status} onChange={event => onStatus(event.target.value as MediaStatus)}><option>Quero consumir</option><option>Em andamento</option><option>Concluído</option><option>Pausado</option></select><ChevronDown size={13}/></div><div className="progress-label"><span>Progresso</span><b>{item.progress}{item.total_count ? ` / ${item.total_count}` : ''}</b></div><div className="progress-track"><i style={{ width: `${percentage}%` }}/></div><div className="progress-controls"><button onClick={() => onProgress(Math.max(0, item.progress - 1))}>−</button><span>{unit}</span><button onClick={() => onProgress(item.progress + 1)}>+</button></div></div></article>
}
