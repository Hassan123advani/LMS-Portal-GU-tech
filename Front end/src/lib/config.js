// Environment flags that the app shell needs at start-up. Kept separate from
// realtime.js so the Supabase client (only used by classroom chat) is not part
// of the initial bundle.
export const isSupabaseConfigured = Boolean(
  import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY,
);
