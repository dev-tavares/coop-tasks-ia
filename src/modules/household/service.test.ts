import { describe, expect, it, vi } from 'vitest'
import type { SupabaseClient } from '@supabase/supabase-js'
import { acceptHouseholdInvite, createHousehold, createHouseholdInvite, extractInviteToken, getMemberNames } from './service'

function fakeClient(rpc: ReturnType<typeof vi.fn>) {
  return { rpc } as unknown as SupabaseClient
}

describe('household service', () => {
  it('accepts an invite token or a full invite URL', () => {
    const token = '14876b3c-90d4-4f78-8cd2-94f6f93cfd9d'
    expect(extractInviteToken(token)).toBe(token)
    expect(extractInviteToken(`https://coop.example/?invite=${token}`)).toBe(token)
    expect(extractInviteToken('not-an-invite')).toBeNull()
  })

  it('creates a household through its database function', async () => {
    const rpc = vi.fn().mockResolvedValue({ data: 'household-1', error: null })
    await expect(createHousehold(fakeClient(rpc))).resolves.toBe('household-1')
    expect(rpc).toHaveBeenCalledWith('create_household')
  })

  it('returns the one-time invite and expiry', async () => {
    const invite = { invite_token: '14876b3c-90d4-4f78-8cd2-94f6f93cfd9d', expires_at: '2026-12-22T00:00:00Z' }
    const rpc = vi.fn().mockResolvedValue({ data: [invite], error: null })
    await expect(createHouseholdInvite(fakeClient(rpc), 'household-1')).resolves.toEqual(invite)
    expect(rpc).toHaveBeenCalledWith('create_household_invite', { p_household_id: 'household-1' })
  })

  it('rejects invalid invitations before calling the database', async () => {
    const rpc = vi.fn()
    await expect(acceptHouseholdInvite(fakeClient(rpc), 'bad-token')).rejects.toThrow('Este convite não parece válido.')
    expect(rpc).not.toHaveBeenCalled()
  })
})

describe('getMemberNames', () => {
  it('requests names without accepting caller-provided household IDs', async () => {
    const rpc = vi.fn().mockResolvedValue({ data: [{ user_id: 'a', display_name: 'Ana' }] })
    await expect(getMemberNames(fakeClient(rpc))).resolves.toEqual({ a: 'Ana' })
    expect(rpc).toHaveBeenCalledWith('household_display_names')
  })

  it('keeps tasks accessible when names are unavailable', async () => {
    const rpc = vi.fn().mockResolvedValue({ error: new Error('Offline') })
    await expect(getMemberNames(fakeClient(rpc))).resolves.toEqual({})
  })
})
