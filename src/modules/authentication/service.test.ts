import { describe, expect, it, vi } from 'vitest'
import type { SupabaseClient } from '@supabase/supabase-js'
import { signInWithGoogle, signOut } from './service'

function fakeClient(auth: Record<string, unknown>) {
  return { auth } as unknown as SupabaseClient
}

describe('authentication service', () => {
  it('starts Google OAuth and returns to the current app origin', async () => {
    const signInWithOAuth = vi.fn().mockResolvedValue({ error: null })
    await signInWithGoogle(fakeClient({ signInWithOAuth }), 'https://coop-tasks.example')

    expect(signInWithOAuth).toHaveBeenCalledWith({
      provider: 'google',
      options: { redirectTo: 'https://coop-tasks.example' },
    })
  })

  it('does not expose provider details when OAuth setup fails', async () => {
    const client = fakeClient({
      signInWithOAuth: vi.fn().mockResolvedValue({ error: new Error('private provider detail') }),
    })
    await expect(signInWithGoogle(client, 'http://localhost:5173'))
      .rejects.toThrow('Não foi possível iniciar o acesso com Google. Verifique a configuração e tente novamente.')
  })

  it('ends the Supabase session', async () => {
    const signOutMock = vi.fn().mockResolvedValue({ error: null })
    await signOut(fakeClient({ signOut: signOutMock }))
    expect(signOutMock).toHaveBeenCalledOnce()
  })
})
