import './App.css'
import { useState } from 'react'
import { AuthProvider, AuthenticationScreen, useAuth } from './modules/authentication'
import { ProfileScreen } from './modules/users'
import { HouseholdScreen, type Household } from './modules/household'
import { TasksScreen } from './modules/tasks'

function App() {
  return <AuthProvider><AppContent /></AuthProvider>
}

function AppContent() {
  const { user, loading, signOut } = useAuth()
  const [signOutError, setSignOutError] = useState('')
  const [household, setHousehold] = useState<Household | null>()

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
        <h1 id="welcome-title">Olá,<br /><em>vamos dividir o dia.</em></h1>
        <p>Um passo de cada vez, no ritmo de vocês.</p>
        {signOutError && <p className="form-message error" role="alert">{signOutError}</p>}
        <div className="account-cards-grid">
          <ProfileScreen />
          <HouseholdScreen onHouseholdChange={setHousehold} />
        </div>
        {household && <TasksScreen householdId={household.id} userId={user.id} />}
      </section>
      <footer>Feito para dividir o cotidiano<span>✳</span></footer>
    </main>
  )
}

export default App
