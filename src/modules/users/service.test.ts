import { describe, expect, it, vi } from 'vitest'
import type { SupabaseClient } from '@supabase/supabase-js'
import { getInitials, getMyProfile, saveMyProfile, validateProfile } from './service'

function clientWith(query: Record<string, unknown> = {}) {
  return { from: vi.fn(() => query) } as unknown as SupabaseClient
}

describe('users service', () => {
  it('validates display name and derives initials', () => {
    expect(validateProfile({ display_name: '  ' })).not.toBeNull()
    expect(validateProfile({ display_name: 'a'.repeat(41) })).not.toBeNull()
    expect(validateProfile({ display_name: '  Ana Silva  ' })).toBeNull()
    expect(getInitials('  Ana   Silva Costa ')).toBe('AS')
  })

  it('reads only the current user profile', async () => {
    const maybeSingle = vi.fn().mockResolvedValue({ data: { user_id: 'user-1', display_name: 'Ana' }, error: null })
    const eq = vi.fn().mockReturnValue({ maybeSingle })
    const select = vi.fn().mockReturnValue({ eq })
    const db = { select, eq, maybeSingle }
    const client = clientWith(db)

    await expect(getMyProfile(client, 'user-1')).resolves.toEqual({ user_id: 'user-1', display_name: 'Ana' })
    expect(eq).toHaveBeenCalledWith('user_id', 'user-1')
  })

  it('does not write an invalid profile', async () => {
    const upsert = vi.fn()
    const client = clientWith({ upsert })
    await expect(saveMyProfile(client, 'user-1', { display_name: '' })).rejects.toThrow('O nome precisa ter entre 1 e 40 caracteres.')
    expect(upsert).not.toHaveBeenCalled()
  })
})
