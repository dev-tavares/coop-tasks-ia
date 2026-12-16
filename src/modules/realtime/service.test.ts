import { describe, expect, it } from 'vitest'
import { mapRealtimeStatus } from './service'

describe('realtime status', () => {
  it('maps subscription states to simple client states', () => {
    expect(mapRealtimeStatus('SUBSCRIBED')).toBe('connected')
    expect(mapRealtimeStatus('CHANNEL_ERROR')).toBe('disconnected')
    expect(mapRealtimeStatus('TIMED_OUT')).toBe('disconnected')
    expect(mapRealtimeStatus('CLOSED')).toBe('disconnected')
    expect(mapRealtimeStatus('JOINING')).toBe('connecting')
  })
})
