import type { SupabaseClient } from '@supabase/supabase-js'

export async function signInWithGoogle(client: SupabaseClient, redirectTo: string): Promise<void> {
  const { error } = await client.auth.signInWithOAuth({
    provider: 'google',
    options: { redirectTo },
  })
  if (error) throw new Error('Não foi possível iniciar o acesso com Google. Verifique a configuração e tente novamente.')
}

export async function signOut(client: SupabaseClient): Promise<void> {
  const { error } = await client.auth.signOut()
  if (error) throw new Error('Não foi possível encerrar a sessão. Tente novamente.')
}
