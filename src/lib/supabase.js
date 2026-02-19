import { createClient } from "@supabase/supabase-js";

let _client = null;

/** Get Supabase client; creates it using current env (safe for Server Actions). */
export function getSupabase() {
  if (_client) return _client;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) {
    console.error(
      "Missing Supabase env: NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY must be set in .env.local"
    );
    return null;
  }
  _client = createClient(url, key);
  return _client;
}


