import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { Session, User } from '@supabase/supabase-js'
import { getSupabaseClient } from '../shared'
import { signInWithGoogle, signOut } from './service'

type AuthContextValue = {
  user: User | null
  loading: boolean
  configured: boolean
  googleOAuthEnabled: boolean
  signInWithGoogle: () => Promise<void>
  signOut: () => Promise<void>
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null)
  const [loading, setLoading] = useState(true)
  const [client] = useState(() => {
    try { return getSupabaseClient() } catch { return null }
  })
  const googleOAuthEnabled = Boolean(client) && import.meta.env.VITE_GOOGLE_OAUTH_ENABLED === 'true'

  useEffect(() => {
    if (!client) {
      setLoading(false)
      return
    }

    let active = true
    client.auth.getSession().then(({ data, error }) => {
      if (active) {
        if (!error) setSession(data.session)
        setLoading(false)
      }
    })
    const { data: { subscription } } = client.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession)
      setLoading(false)
    })
    return () => {
      active = false
      subscription.unsubscribe()
    }
  }, [client])

  const value = useMemo<AuthContextValue>(() => ({
    user: session?.user ?? null,
    loading,
    configured: Boolean(client),
    googleOAuthEnabled,
    signInWithGoogle: async () => {
      if (!client) throw new Error('Configure o Supabase para habilitar sua conta.')
      if (!googleOAuthEnabled) throw new Error('O login Google ainda não está habilitado neste ambiente.')
      const redirect = new URL('/', window.location.origin)
      const invite = new URLSearchParams(window.location.search).get('invite')
      if (invite) redirect.searchParams.set('invite', invite)
      await signInWithGoogle(client, redirect.toString())
    },
    signOut: async () => {
      if (!client) return
      await signOut(client)
    },
  }), [client, googleOAuthEnabled, loading, session])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth precisa estar dentro de AuthProvider.')
  return context
}
