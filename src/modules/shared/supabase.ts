import { createClient } from '@supabase/supabase-js'

let client: ReturnType<typeof createClient> | undefined

export function getSupabaseClient() {
  const url = import.meta.env.VITE_SUPABASE_URL
  const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

  if (!url || !key) {
    throw new Error('Configure VITE_SUPABASE_URL e VITE_SUPABASE_PUBLISHABLE_KEY.')
  }

  client ??= createClient(url, key)
  return client
}
