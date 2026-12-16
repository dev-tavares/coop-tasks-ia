import type { RealtimeChannel, SupabaseClient } from '@supabase/supabase-js'

export type RealtimeConnectionState = 'connecting' | 'connected' | 'disconnected'
export type RealtimeSubscriptionOptions = {
  channelName: string
  tableName: string
  filter?: string
  schema?: string
}
export type RealtimeSubscriptionCallbacks = {
  onChange: () => void
  onConnectionChange?: (state: RealtimeConnectionState) => void
}

export function mapRealtimeStatus(status: string): RealtimeConnectionState {
  if (status === 'SUBSCRIBED') return 'connected'
  if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT' || status === 'CLOSED') return 'disconnected'
  return 'connecting'
}

export function subscribeToTableChanges(client: SupabaseClient, options: RealtimeSubscriptionOptions, callbacks: RealtimeSubscriptionCallbacks): () => void {
  const channel: RealtimeChannel = client.channel(options.channelName)
    .on('postgres_changes', {
      event: '*', schema: options.schema ?? 'public', table: options.tableName, filter: options.filter,
    }, callbacks.onChange)
    .subscribe((status) => {
      const state = mapRealtimeStatus(status)
      callbacks.onConnectionChange?.(state)
      if (state === 'connected') callbacks.onChange()
    })

  return () => { void client.removeChannel(channel) }
}
