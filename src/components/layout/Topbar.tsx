import { Menu, Plus, Search } from 'lucide-react'

interface TopbarProps {
  title: string
  avatar?: string
  onMenu: () => void
  onAdd: () => void
  onLogin: () => void
}

export function Topbar({ title, avatar, onMenu, onAdd, onLogin }: TopbarProps) {
  return <header className="topbar">
    <div className="topbar-left"><button className="mobile-menu icon-btn" onClick={onMenu}><Menu size={20}/></button><div className="breadcrumb">Biblioteca <span>/</span> <strong>{title}</strong></div></div>
    <div className="top-actions"><button className="search-shortcut" onClick={onAdd}><Search size={16}/><span>Buscar anime ou mangá...</span><kbd>⌘ K</kbd></button><button className="add-button" onClick={onAdd}><Plus size={17}/><span>Adicionar</span></button><button className="top-avatar" onClick={onLogin}>{avatar ?? 'O'}</button></div>
  </header>
}
