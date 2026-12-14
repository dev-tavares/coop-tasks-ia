import type { SupabaseClient } from '@supabase/supabase-js'

export type UserProfile = { user_id: string; display_name: string }
export type ProfileInput = { display_name: string }

export function validateProfile(input: ProfileInput): string | null {
  const name = input.display_name.trim()
  if (name.length < 1 || name.length > 40) return 'O nome precisa ter entre 1 e 40 caracteres.'
  return null
}

export function getInitials(name: string): string {
  return name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]?.toLocaleUpperCase() ?? '').join('')
}

export async function getMyProfile(client: SupabaseClient, userId: string): Promise<UserProfile | null> {
  if (!userId) throw new Error('Entre na sua conta para acessar o perfil.')
  const { data, error } = await client.from('user_profiles')
    .select('user_id, display_name')
    .eq('user_id', userId)
    .maybeSingle()

  if (error) throw new Error('Não foi possível carregar seu perfil. Tente novamente.')
  return data
}

export async function saveMyProfile(client: SupabaseClient, userId: string, input: ProfileInput): Promise<UserProfile> {
  const validation = validateProfile(input)
  if (validation) throw new Error(validation)
  if (!userId) throw new Error('Entre na sua conta para editar o perfil.')
  const { data, error } = await client.from('user_profiles')
    .upsert({ user_id: userId, display_name: input.display_name.trim() }, { onConflict: 'user_id' })
    .select('user_id, display_name')
    .single()

  if (error || !data) throw new Error('Não foi possível salvar seu perfil. Tente novamente.')
  return data
}
