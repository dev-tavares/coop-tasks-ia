import { useState } from 'react'
import { useAuth } from './AuthProvider'

export function AuthenticationScreen() {
  const { signInWithGoogle, configured, googleOAuthEnabled } = useAuth()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  async function handleGoogleSignIn() {
    setBusy(true)
    setError('')
    try {
      await signInWithGoogle()
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Ocorreu um erro. Tente novamente.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="Coop Tasks início">
          <span className="brand-mark" aria-hidden="true">c</span>
          <span>coop<span className="brand-light">tasks</span></span>
        </a>
        <span className="stage-label">Seu dia, em parceria</span>
      </header>
      <section className="welcome auth-layout" aria-labelledby="auth-title">
        <div className="eyebrow"><span /> UM PASSO DE CADA VEZ</div>
        <h1 id="auth-title">Mais leve quando<br />é <em>compartilhado.</em></h1>
        <p>Entre com sua conta Google para organizar as tarefas da casa, juntos.</p>
        <section className="auth-card">
          <div className="auth-heading">
            <div>
              <strong>Que bom ter você por aqui</strong>
              <span>Use sua conta Google para entrar ou criar seu acesso.</span>
            </div>
            <span className="setup-icon" aria-hidden="true">✳</span>
          </div>
          {error && <p className="form-message error" role="alert">{error}</p>}
          {!configured && <p className="form-message setup-note">Configure o Supabase para ativar o acesso.</p>}
          {configured && !googleOAuthEnabled && <p className="form-message setup-note">O login Google ainda não está habilitado no Supabase para este ambiente.</p>}
          <button className="google-button" type="button" onClick={() => void handleGoogleSignIn()} disabled={busy || !configured || !googleOAuthEnabled}>
            <svg aria-hidden="true" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z" transform="translate(0 4)"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.88c-.58 2.96-2.26 5.48-4.77 7.18l7.73 6C44.35 37.93 47 31.85 47 24.55Z" transform="translate(0 0)"/><path fill="#FBBC05" d="M10.53 28.59a14.4 14.4 0 0 1 0-9.18l-7.98-6.2a23.9 23.9 0 0 0 0 21.58l7.98-6.2Z" transform="translate(0 4)"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.9-5.8l-7.73-6c-2.14 1.44-4.89 2.3-8.17 2.3-6.26 0-11.57-4.22-13.46-9.91l-7.98 6.2C6.51 42.62 14.62 48 24 48Z" transform="translate(0 -4)"/></svg>
            {busy ? 'Conectando…' : 'Continuar com Google'}
          </button>
        </section>
      </section>
      <footer>Feito para dividir o cotidiano<span>✳</span></footer>
    </main>
  )
}
