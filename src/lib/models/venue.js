import { getSupabase } from "@/lib/supabase";

/**
 * Insert a venue into the Supabase venues table.
 * Table must exist with columns: address, zip_code, state, city (and optionally id with default gen_random_uuid()).
 * If RLS is enabled, add a policy that allows INSERT for your role (e.g. anon or authenticated).
 * @param {Object} venue - { address, zip_code, state, city }
 * @returns {{ data: unknown, error: { message: string } | null }}
 */
export async function createVenue(venue) {
  const supabase = getSupabase();
  if (!supabase) {
    return {
      data: null,
      error: {
        message:
          "Supabase is not configured. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to .env.local",
      },
    };
  }
  const { data, error } = await supabase
    .from("venues")
    .insert(venue)
    .select()
    .single();
  return { data, error };
}

/**
 * Fetch all venues from Supabase.
 * @returns {{ data: any[] | null, error: any }}
 */
export async function getVenues() {
  const supabase = getSupabase();
  if (!supabase) return { data: [], error: { message: "Supabase not configured" } };

  const { data, error } = await supabase
    .from("venues")
    .select("id, venue_name, address, city, state")
    .order("created_at", { ascending: false });

  return { data, error };
}
