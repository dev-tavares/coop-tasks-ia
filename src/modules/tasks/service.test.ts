import { describe, expect, it, vi } from 'vitest'
import type { SupabaseClient } from '@supabase/supabase-js'
import { calculateTaskProgress, completeTask, getLocalTaskDate, isTaskDate, normalizeTaskTitle, reopenTask } from './service'

const task = (completed_at: string | null) => ({ completed_at })

describe('tasks service', () => {
  it('validates calendar dates without timezone conversion', () => {
    expect(isTaskDate('2024-02-29')).toBe(true)
    expect(isTaskDate('2025-02-29')).toBe(false)
    expect(isTaskDate('2025-2-09')).toBe(false)
    expect(getLocalTaskDate(new Date(2025, 0, 2, 23, 30))).toBe('2025-01-02')
  })

  it('normalizes and validates task titles', () => {
    expect(normalizeTaskTitle('  Lavar a louça  ')).toBe('Lavar a louça')
    expect(() => normalizeTaskTitle('  ')).toThrow()
    expect(() => normalizeTaskTitle('x'.repeat(121))).toThrow()
  })

  it('calculates progress for empty, pending and completed days', () => {
    expect(calculateTaskProgress([])).toEqual({ completed: 0, total: 0, percent: 0 })
    expect(calculateTaskProgress([task(null), task(null)])).toEqual({ completed: 0, total: 2, percent: 0 })
    expect(calculateTaskProgress([task('2026-12-14T12:00:00Z'), task(null)])).toEqual({ completed: 1, total: 2, percent: 50 })
  })

  it('uses atomic and idempotent database transitions', async () => {
    const rpc = vi.fn().mockResolvedValue({ data: { id: 't-1' }, error: null })
    const client = { rpc } as unknown as SupabaseClient
    await completeTask(client, 't-1')
    await reopenTask(client, 't-1')
    expect(rpc).toHaveBeenNthCalledWith(1, 'complete_task', { p_task_id: 't-1' })
    expect(rpc).toHaveBeenNthCalledWith(2, 'reopen_task', { p_task_id: 't-1' })
  })
})
