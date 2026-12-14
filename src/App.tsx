import './App.css'
import { useState } from 'react'
import { AuthProvider, AuthenticationScreen, useAuth } from './modules/authentication'
import { ProfileScreen } from './modules/users'
import { HouseholdScreen } from './modules/household'

function App() {
  return <AuthProvider><AppContent /></AuthProvider>
}

function AppContent() {
  const { user, loading, signOut } = useAuth()
  const [signOutError, setSignOutError] = useState('')

  if (loading) return <main className="app-shell loading-state">Carregando sua sessão…</main>
  if (!user) return <AuthenticationScreen />

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="Coop Tasks início">
          <span className="brand-mark" aria-hidden="true">c</span>
          <span>coop<span className="brand-light">tasks</span></span>
        </a>
        <div className="account-actions">
          <span className="stage-label">{user.email}</span>
          <button className="text-button" onClick={async () => {
            setSignOutError('')
            try { await signOut() } catch (error) {
              setSignOutError(error instanceof Error ? error.message : 'Não foi possível sair.')
            }
          }}>Sair</button>
        </div>
      </header>
      <section className="welcome" aria-labelledby="welcome-title">
        <div className="eyebrow"><span /> UM PASSO DE CADA VEZ</div>
        <h1 id="welcome-title">Olá,<br /><em>estamos juntos.</em></h1>
        <p>Sua conta está pronta. Em breve, você poderá compartilhar as tarefas da casa.</p>
        {signOutError && <p className="form-message error" role="alert">{signOutError}</p>}
        <div className="setup-card">
          <div className="setup-icon" aria-hidden="true">✳</div>
          <div>
            <strong>Próximo passo: criar seu espaço</strong>
            <span>A área compartilhada chega na próxima etapa.</span>
          </div>
          <span className="status-dot" aria-label="Etapa inicial" />
        </div>
        <ProfileScreen />
        <HouseholdScreen />
      </section>
      <footer>Feito para dividir o cotidiano<span>✳</span></footer>
    </main>
  )
}

export default App
