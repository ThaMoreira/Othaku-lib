import { BookOpen, ChartNoAxesCombined, CircleHelp, Compass, Library, LogIn, LogOut, Settings, Sparkles, Tv, X } from 'lucide-react'
import type { AppView } from '../../types/media'

const navigation = [
  { id: 'dashboard', label: 'Visão geral', icon: Compass },
  { id: 'anime', label: 'Meus animes', icon: Tv },
  { id: 'manga', label: 'Meus mangás', icon: BookOpen },
  { id: 'list', label: 'Minha lista', icon: Library },
  { id: 'stats', label: 'Estatísticas', icon: ChartNoAxesCombined },
] as const

interface SidebarProps {
  view: AppView
  onNavigate: (view: AppView) => void
  plannedCount: number
  mobileOpen: boolean
  onClose: () => void
  userEmail?: string
  onLogin: () => void
  onLogout: () => void
  onNotify: (message: string) => void
}

export function Sidebar({ view, onNavigate, plannedCount, mobileOpen, onClose, userEmail, onLogin, onLogout, onNotify }: SidebarProps) {
  return <>
    <aside className={`sidebar ${mobileOpen ? 'open' : ''}`}>
      <div className="brand"><div className="brand-mark"><Library size={21}/></div><span>othaku<span className="brand-light">library</span></span><button className="mobile-close icon-btn" onClick={onClose}><X size={18}/></button></div>
      <div className="workspace-label">BIBLIOTECA PESSOAL</div>
      <nav className="nav-list">{navigation.map(item => {
        const Icon = item.icon
        return <button key={item.id} className={`nav-item ${view === item.id ? 'active' : ''}`} onClick={() => onNavigate(item.id)}><Icon size={18}/><span>{item.label}</span>{item.id === 'list' && <span className="nav-count">{plannedCount}</span>}</button>
      })}</nav>
      <div className="sidebar-bottom">
        <div className="tip-card"><div className="tip-icon"><Sparkles size={16}/></div><strong>Sua jornada othaku</strong><p>Organize suas histórias favoritas em um só lugar.</p></div>
        <button className="nav-item muted" onClick={() => onNotify('Configurações estarão disponíveis em breve.')}><Settings size={18}/><span>Configurações</span></button>
        <button className="nav-item muted" onClick={() => onNotify('Central de ajuda em breve.')}><CircleHelp size={18}/><span>Ajuda</span></button>
        <div className="profile-row"><div className="avatar">{userEmail?.[0]?.toUpperCase() ?? 'O'}</div><div className="profile-copy"><strong>{userEmail?.split('@')[0] ?? 'Visitante'}</strong><small>{userEmail ? 'Conta conectada' : 'Faça login para começar'}</small></div>{userEmail ? <button className="icon-btn" title="Sair" onClick={onLogout}><LogOut size={17}/></button> : <button className="icon-btn" title="Entrar" onClick={onLogin}><LogIn size={17}/></button>}</div>
      </div>
    </aside>
    {mobileOpen && <div className="scrim" onClick={onClose}/>}
  </>
}
