import { createClient } from '@supabase/supabase-js';

// Vite exposes env vars that start with VITE_ to the client. Set these in your
// .env (or .env.local) file at the project root. Example names used here:
// VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

if (!supabaseUrl || !supabaseAnonKey) {
  // Fail fast in dev to make it obvious the env vars are missing.
  // In production you might want a different strategy.
  throw new Error('Missing VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY environment variables');
}

const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  // Optional: configure global fetch or other options here
  // fetch: customFetch,
});

export default supabase;
