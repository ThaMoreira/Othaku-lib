import { useState } from 'react'
import type { FormEvent } from 'react'
import { Library, X } from 'lucide-react'
import { supabase } from '../../services/supabaseClient'

interface Props {
  open: boolean
  onClose: () => void
  onNotify: (message: string) => void
}

export function AuthModal({ open, onClose, onNotify }: Props) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [mode, setMode] = useState<'login' | 'signup'>('login')
  const [busy, setBusy] = useState(false)
  if (!open) return null

  async function authenticate(event: FormEvent) {
    event.preventDefault()
    if (!supabase) { onNotify('Configure o Supabase para ativar as contas.'); return }
    setBusy(true)
    try {
      const result = mode === 'signup'
        ? await supabase.auth.signUp({ email, password })
        : await supabase.auth.signInWithPassword({ email, password })
      if (result.error) onNotify(result.error.message)
      else { onClose(); onNotify(mode === 'signup' ? 'Confira seu e-mail para confirmar a conta.' : 'Login realizado!') }
    } catch {
      onNotify('Não foi possível autenticar. Tente novamente.')
    } finally { setBusy(false) }
  }

  async function googleLogin() {
    if (!supabase) { onNotify('Configure o Supabase para ativar o login Google.'); return }
    setBusy(true)
    try {
      const { error } = await supabase.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: window.location.origin } })
      if (error) onNotify(error.message)
    } catch { onNotify('Não foi possível iniciar o login Google.') }
    finally { setBusy(false) }
  }

  return <div className="modal-backdrop" onMouseDown={event => { if (event.target === event.currentTarget) onClose() }}><div className="modal auth-modal">
    <div className="modal-head"><div className="brand auth-brand"><div className="brand-mark"><Library size={20}/></div><span>othaku<span className="brand-light">library</span></span></div><button className="icon-btn" onClick={onClose}><X size={20}/></button></div>
    <div className="auth-intro"><h2>{mode === 'login' ? 'Que bom ter você de volta.' : 'Crie seu espaço othaku.'}</h2><p>Acesse sua conta para manter sua biblioteca sincronizada.</p></div>
    <button className="google-button" onClick={googleLogin} disabled={busy}><GoogleMark/> Continuar com Google</button><div className="or-divider"><span/>ou continue com e-mail<span/></div>
    <form className="auth-form" onSubmit={authenticate}><label className="field-label">E-mail<input type="email" required value={email} onChange={event => setEmail(event.target.value)} placeholder="voce@email.com"/></label><label className="field-label">Senha<input type="password" minLength={6} required value={password} onChange={event => setPassword(event.target.value)} placeholder="Mínimo de 6 caracteres"/></label><button className="add-button auth-submit" disabled={busy}>{busy ? 'Aguarde...' : mode === 'login' ? 'Entrar' : 'Criar conta'}</button></form>
    <p className="auth-switch">{mode === 'login' ? 'Ainda não tem conta?' : 'Já tem uma conta?'} <button onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}>{mode === 'login' ? 'Criar conta' : 'Fazer login'}</button></p>
    {!supabase && <p className="demo-warning">Modo demonstração: configure as variáveis do Supabase para ativar autenticação e sincronização entre dispositivos.</p>}
  </div></div>
}

function GoogleMark() {
  return <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11c-.5 2.5-1.9 4.6-4 6v5h6.5c3.8-3.5 6.1-8.6 6.1-14.7z"/><path fill="#4CAF50" d="M24 44c5.5 0 10.1-1.8 13.5-4.8l-6.5-5c-1.8 1.2-4.1 2-7 2-5.3 0-9.8-3.6-11.4-8.4H5.9v5.2C9.3 39.6 16.1 44 24 44z"/><path fill="#1976D2" d="M12.6 27.8a12 12 0 0 1 0-7.6V15H5.9a20 20 0 0 0 0 18z"/><path fill="#E53935" d="M24 11.8c3 0 5.7 1 7.8 3.1l5.8-5.8C34.1 5.8 29.5 4 24 4 16.1 4 9.3 8.4 5.9 15l6.7 5.2c1.6-4.8 6.1-8.4 11.4-8.4z"/></svg>
}
