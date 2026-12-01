import { BookOpen, Check, Library, Tv } from 'lucide-react'
import { PageHeading } from '../../components/common/PageHeading'
import { StatCard } from '../../components/common/StatCard'
import type { LibraryItem } from '../../types/media'

export function StatsPage({ items }: { items: LibraryItem[] }) {
  const animeCount = items.filter(item => item.kind === 'anime').length
  const mangaCount = items.filter(item => item.kind === 'manga').length
  const completed = items.filter(item => item.status === 'Concluído').length
  const inProgress = items.filter(item => item.status === 'Em andamento').length
  const percentage = (count: number) => `${items.length ? count / items.length * 100 : 0}%`
  return <><PageHeading title="Suas estatísticas" subtitle="Uma visão geral da sua jornada pelo universo othaku."/><section className="stats-grid"><StatCard icon={<Library size={18}/>} label="Total de obras" value={items.length.toString()} note="na biblioteca"/><StatCard icon={<Tv size={18}/>} label="Animes" value={animeCount.toString()} note="catalogados"/><StatCard icon={<BookOpen size={18}/>} label="Mangás" value={mangaCount.toString()} note="catalogados"/><StatCard icon={<Check size={18}/>} label="Concluídos" value={completed.toString()} note="finalizados"/></section><div className="stats-panel"><h3>Distribuição da biblioteca</h3><div className="bar-row"><span>Animes</span><div className="bar-track"><i style={{ width: percentage(animeCount) }}/></div><b>{animeCount}</b></div><div className="bar-row"><span>Mangás</span><div className="bar-track"><i style={{ width: percentage(mangaCount) }}/></div><b>{mangaCount}</b></div><div className="bar-row"><span>Em andamento</span><div className="bar-track"><i style={{ width: percentage(inProgress) }}/></div><b>{inProgress}</b></div></div></>
}
