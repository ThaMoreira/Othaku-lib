import { BookOpen, ChartNoAxesCombined, Check, Library, Plus, Sparkles, Tv } from 'lucide-react'
import { EmptyState } from '../../components/common/EmptyState'
import { StatCard } from '../../components/common/StatCard'
import { ContinueCard, PosterCard } from '../../components/common/MediaCards'
import type { AppView, LibraryItem } from '../../types/media'

interface Props {
  items: LibraryItem[]
  onAdd: () => void
  onNavigate: (view: AppView) => void
  onOpenItem: (item: LibraryItem) => void
}

export function DashboardPage({ items, onAdd, onNavigate, onOpenItem }: Props) {
  const animeCount = items.filter(item => item.kind === 'anime').length
  const mangaCount = items.filter(item => item.kind === 'manga').length
  const completed = items.filter(item => item.status === 'Concluído').length
  const inProgress = items.filter(item => item.status === 'Em andamento').length
  const continuing = items.filter(item => item.status === 'Em andamento').slice(0, 3)

  return <>
    <section className="welcome-row"><div><div className="eyebrow"><Sparkles size={13}/> SEU UNIVERSO, ORGANIZADO</div><h1>Olá, othaku<span className="purple-dot">.</span></h1><p className="subheading">Continue de onde suas histórias pararam.</p></div><button className="outline-button" onClick={() => onNavigate('stats')}><ChartNoAxesCombined size={16}/> Ver estatísticas</button></section>
    <section className="hero-banner"><div className="hero-copy"><span className="hero-pill"><Sparkles size={12}/> SUA BIBLIOTECA</span><h2>Cada história merece<br/>um lugar especial.</h2><p>Seu próximo capítulo começa aqui. Explore, acompanhe e guarde suas obras favoritas.</p><button className="hero-button" onClick={onAdd}>Adicionar à biblioteca <Plus size={16}/></button></div><div className="hero-art"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="hero-glow"/><div className="floating-book book-back"><BookOpen size={42}/></div><div className="floating-book book-front"><Sparkles size={42}/></div><div className="hero-star star-a">✦</div><div className="hero-star star-b">✧</div></div></section>
    <section className="stats-grid"><StatCard icon={<Library size={18}/>} label="Na biblioteca" value={items.length.toString()} note="obras catalogadas"/><StatCard icon={<Tv size={18}/>} label="Animes" value={animeCount.toString()} note="na sua coleção"/><StatCard icon={<BookOpen size={18}/>} label="Mangás" value={mangaCount.toString()} note="na sua coleção"/><StatCard icon={<Check size={18}/>} label="Concluídos" value={completed.toString()} note="histórias finalizadas"/></section>
    <section className="section-block"><div className="section-heading"><div><h3>Continue acompanhando</h3><p>Suas leituras e episódios em andamento</p></div><button className="text-button" onClick={() => onNavigate('anime')}>Ver animes <span>→</span></button></div><div className="continue-grid">{continuing.length ? continuing.map(item => <ContinueCard key={item.id} item={item} onClick={() => onOpenItem(item)}/>) : <EmptyState onAdd={onAdd} text="Você ainda não começou nenhuma obra."/>}</div></section>
    <section className="section-block"><div className="section-heading"><div><h3>Adicionados recentemente</h3><p>Um cantinho para suas novas descobertas</p></div><button className="text-button" onClick={() => onNavigate('anime')}>Explorar coleção <span>→</span></button></div><div className="poster-grid">{items.slice(0, 5).map(item => <PosterCard key={item.id} item={item} onClick={() => onOpenItem(item)}/>)}<button className="add-poster" onClick={onAdd}><span><Plus size={22}/></span><strong>Adicionar obra</strong><small>Encontre algo novo</small></button></div></section>
  </>
}
