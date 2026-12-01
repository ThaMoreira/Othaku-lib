import { useEffect, useMemo, useState } from 'react'
import { Check, Library } from 'lucide-react'
import { Sidebar } from './components/layout/Sidebar'
import { Topbar } from './components/layout/Topbar'
import { AddMediaModal } from './components/modals/AddMediaModal'
import { AuthModal } from './components/modals/AuthModal'
import { DashboardPage } from './features/dashboard/DashboardPage'
import { LibraryPage } from './features/library/LibraryPage'
import { StatsPage } from './features/stats/StatsPage'
import { useLibrary } from './hooks/useLibrary'
import { supabase } from './services/supabaseClient'
import type { AppView, LibraryItem, MediaStatus } from './types/media'

const viewTitles: Record<AppView, string> = {
  dashboard: 'Visão geral', anime: 'Meus animes', manga: 'Meus mangás', list: 'Minha lista', stats: 'Estatísticas',
}

export default function App() {
  const [view, setView] = useState<AppView>('dashboard')
  const [user, setUser] = useState<{ id: string; email?: string } | null>(null)
  const [authReady, setAuthReady] = useState(!supabase)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [addModalOpen, setAddModalOpen] = useState(false)
  const [authModalOpen, setAuthModalOpen] = useState(false)
  const [busy, setBusy] = useState(false)
  const [toast, setToast] = useState('')
  const { items, setItems, save, remove, loadingLibrary } = useLibrary(user?.id)

  useEffect(() => {
    if (authReady && !user) setAuthModalOpen(true)
  }, [authReady, user])

  useEffect(() => {
    if (!supabase) return
    let active = true
    supabase.auth.getSession()
      .then(({ data }) => { if (active) setUser(data.session?.user ? { id: data.session.user.id, email: data.session.user.email } : null) })
      .catch(() => notify('Não foi possível verificar sua sessão.'))
      .finally(() => { if (active) setAuthReady(true) })
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ? { id: session.user.id, email: session.user.email } : null)
    })
    return () => { active = false; listener.subscription.unsubscribe() }
  }, [])

  function notify(message: string) {
    setToast(message)
    window.setTimeout(() => setToast(''), 3000)
  }

  const plannedCount = useMemo(() => items.filter(item => item.status === 'Quero consumir').length, [items])
  async function addItem(item: LibraryItem, progress: number, status: MediaStatus) {
    if (!user) { setAuthModalOpen(true); return }
    setBusy(true)
    try {
      const nextItem = { ...item, progress, status }
      await save(nextItem)
      setAddModalOpen(false)
      notify('Adicionado à sua biblioteca!')
    } catch {
      notify('Não foi possível salvar. Verifique sua conexão e a configuração do banco.')
    } finally { setBusy(false) }
  }

  async function updateItem(item: LibraryItem, changes: Partial<LibraryItem>) {
    if (!user) { setAuthModalOpen(true); return }
    try { await save({ ...item, ...changes }) }
    catch { notify('Não foi possível atualizar a obra.') }
  }

  async function removeItem(item: LibraryItem) {
    if (!user) { setAuthModalOpen(true); return }
    try { await remove(item); notify('Obra removida da biblioteca.') }
    catch { notify('Não foi possível remover a obra.') }
  }

  async function logout() {
    if (supabase) await supabase.auth.signOut()
    setUser(null)
    setItems([])
    setView('dashboard')
    notify('Você saiu da sua conta.')
  }

  function openAddModal() {
    if (!user) { setAuthModalOpen(true); return }
    setAddModalOpen(true)
  }

  function navigate(nextView: AppView) {
    setView(nextView)
    setMobileMenuOpen(false)
  }

  function openItem(item: LibraryItem) {
    navigate(item.kind)
  }

  if (!authReady || loadingLibrary) {
    return <div className="app-loading"><div className="brand-mark"><Library size={22}/></div><span>Preparando sua biblioteca...</span></div>
  }

  return <div className="app-shell">
    <Sidebar view={view} onNavigate={navigate} plannedCount={plannedCount} mobileOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} userEmail={user?.email} onLogin={() => setAuthModalOpen(true)} onLogout={logout} onNotify={notify}/>
    <main className="main-area">
      <Topbar title={viewTitles[view]} avatar={user?.email?.[0]?.toUpperCase()} onMenu={() => setMobileMenuOpen(true)} onAdd={openAddModal} onLogin={() => setAuthModalOpen(true)}/>
      <div className="page-content">
        {view === 'dashboard' && <DashboardPage items={items} onAdd={openAddModal} onNavigate={navigate} onOpenItem={openItem}/>}
        {view === 'stats' && <StatsPage items={items}/>}
        {(view === 'anime' || view === 'manga' || view === 'list') && <LibraryPage view={view} items={items} onAdd={openAddModal} onUpdate={updateItem} onDelete={removeItem}/>}
        <footer className="footer"><span>othaku LIBRARY <i>✦</i> FEITO PARA QUEM AMA BOAS HISTÓRIAS</span><span>Versão 0.4.0</span></footer>
      </div>
    </main>

    <AddMediaModal open={addModalOpen} busy={busy} onClose={() => setAddModalOpen(false)} onAdd={addItem}/>
    <AuthModal open={authModalOpen || !user} onClose={() => setAuthModalOpen(false)} onNotify={notify}/>
    {toast && <div className="toast"><Check size={16}/>{toast}</div>}
  </div>
}
