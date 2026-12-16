import type { SupabaseClient } from '@supabase/supabase-js'

export type HouseholdMember = { user_id: string; role: 'owner' | 'member' }
export type Household = { id: string; members: HouseholdMember[] }
export type HouseholdInvite = { invite_token: string; expires_at: string }

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i

export function isInviteToken(value: string): boolean {
  return UUID_PATTERN.test(value)
}

export function extractInviteToken(value: string): string | null {
  const trimmed = value.trim()
  try {
    const parsed = new URL(trimmed)
    const token = parsed.searchParams.get('invite')
    return token && isInviteToken(token) ? token : null
  } catch {
    return isInviteToken(trimmed) ? trimmed : null
  }
}

export async function getMyHousehold(client: SupabaseClient, userId: string): Promise<Household | null> {
  if (!userId) throw new Error('Entre na sua conta para consultar o espaço.')

  const { data: membership, error: membershipError } = await client.from('household_members')
    .select('household_id')
    .eq('user_id', userId)
    .maybeSingle()
  if (membershipError) throw new Error('Não foi possível carregar seu espaço. Tente novamente.')
  if (!membership) return null

  const { data: members, error: membersError } = await client.from('household_members')
    .select('user_id, role')
    .eq('household_id', membership.household_id)
  if (membersError) throw new Error('Não foi possível carregar os membros. Tente novamente.')

  return { id: membership.household_id, members: members ?? [] }
}

export async function createHousehold(client: SupabaseClient): Promise<string> {
  const { data, error } = await client.rpc('create_household')
  if (error || typeof data !== 'string') throw new Error('Não foi possível criar o espaço. Talvez sua conta já participe de um.')
  return data
}

export async function createHouseholdInvite(client: SupabaseClient, householdId: string): Promise<HouseholdInvite> {
  const { data, error } = await client.rpc('create_household_invite', { p_household_id: householdId })
  const invite = Array.isArray(data) ? data[0] : null
  if (error || !invite?.invite_token || !invite?.expires_at) {
    throw new Error('Não foi possível criar o convite. Confira se ainda há uma vaga no espaço.')
  }
  return invite
}

export async function acceptHouseholdInvite(client: SupabaseClient, inviteToken: string): Promise<string> {
  const token = extractInviteToken(inviteToken)
  if (!token) throw new Error('Este convite não parece válido.')
  const { data, error } = await client.rpc('accept_household_invite', { p_invite_token: token })
  if (error || typeof data !== 'string') {
    throw new Error('O convite expirou, já foi usado ou o espaço está completo.')
  }
  return data
}

export async function getMemberNames(client: SupabaseClient): Promise<Record<string, string>> {
  const { data, error } = await client.rpc('household_display_names')
  if (error) return {}
  const names: Record<string, string> = {}
  for (const member of data ?? []) names[member.user_id] = member.display_name
  return names
}
