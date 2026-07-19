import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

// Whether Supabase is configured for this deploy. Public marketing pages
// (Navbar/Hero/Services/About/Footer) must render fine even when this is
// false — only Supabase-dependent features (lead form, admin login/leads)
// should surface an error, and only when actually used.
export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey)

if (!isSupabaseConfigured) {
  console.error(
    'Missing Supabase env vars. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env.local'
  )
}

// `createClient` throws synchronously if the url/key are missing or blank,
// so only construct it once we know both are present. Consumers must check
// `isSupabaseConfigured` (or handle a null `supabase`) before using it.
export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null
