import './App.css'
import { useCallback, useEffect, useRef, useState } from 'react'
import { AuthProvider, AuthenticationScreen, useAuth } from './modules/authentication'
import { getMyProfile } from './modules/users'
import { HouseholdScreen, getMyHousehold, getMemberNames, type Household } from './modules/household'
import { CoupleMascot, getSupabaseClient } from './modules/shared'
import { TasksScreen } from './modules/tasks'
import { AppHeader, Settings } from './Settings'

export default function App() {
  return <AuthProvider><AppContent /></AuthProvider>
}

function AppContent() {
  const { user, loading } = useAuth()
  if (loading) return <main className="loading-state">Carregando sua sessão…</main>
  if (!user) return <AuthenticationScreen />
  return <Workspace key={user.id} userId={user.id} fallback={user.user_metadata.full_name || user.user_metadata.name || ''} />
}

function Workspace({ userId, fallback }: { userId: string; fallback: string }) {
  const [space, setSpace] = useState<Household | null>()
  const [names, setNames] = useState<Record<string, string>>({ [userId]: fallback })
  const [settings, setSettings] = useState(false)
  const [error, setError] = useState(false)
  const client = getSupabaseClient()

  const request = useRef(0)
  const load = useCallback(async () => {
    const id = ++request.current
    setError(false)
    try {
      const household = getMyHousehold(client, userId).then(result => {
        if (id === request.current) setSpace(result)
        return result
      })
      const [result, memberNames] = await Promise.all([household, getMemberNames(client)])
      if (id !== request.current) return
      const profiles: Record<string, string> = result ? memberNames : {}
      if (!profiles[userId]) {
        const own = await getMyProfile(client, userId)
        profiles[userId] = own?.display_name || fallback
      }
      if (id === request.current) setNames(profiles)
    } catch {
      if (id === request.current) setError(true)
    }
  }, [client, userId, fallback])

  useEffect(() => {
    void load()
    window.addEventListener('focus', load)
    return () => {
      request.current++
      window.removeEventListener('focus', load)
    }
  }, [load])

  function updateName(name: string) {
    // Ignore profile reads started before the save.
    request.current++
    setNames(previous => ({ ...previous, [userId]: name }))
    if (space === undefined || error) void load()
  }

  const partner = space?.members.find(member => member.user_id !== userId)
  return <main className="app-shell">
    <AppHeader mine={names[userId]} partner={partner && names[partner.user_id]} open={() => setSettings(true)} />
    {error && <p className="error" role="alert">Falha ao carregar o espaço. <button onClick={load}>Tentar novamente</button></p>}
    {space ? <TasksScreen key={space.id} householdId={space.id} userId={userId} names={names} />
      : space === null ? <section className="onboarding">
        <CoupleMascot completed={0} total={0} percent={0} />
        <h1>Nosso espaço</h1>
        <HouseholdScreen household={null} refresh={load} />
      </section> : !error && <p className="loading-state">Carregando seu espaço…</p>}
    {settings && <Settings space={space} refresh={load} close={() => setSettings(false)}
      onNameSaved={updateName} />}
  </main>
}
