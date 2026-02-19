import { getSupabase } from "@/lib/supabase";

/**
 * Create a new event linked to a venue.
 * @param {Object} event - { name, artist_name, slug, date, description, venue_id }
 * @returns {{ data: any, error: any }}
 */
export async function createEvent(event) {
    const supabase = getSupabase();
    if (!supabase) return { data: null, error: { message: "Supabase not configured" } };

    const { data, error } = await supabase
        .from("events")
        .insert(event)
        .select()
        .single();

    return { data, error };
}

/**
 * Get all events with pagination and venue details.
 * @param {number} skip - Number of records to skip
 * @param {number} limit - Number of records to fetch
 * @returns {{ data: any, error: any }}
 */
export async function getEvents(skip, limit) {
    const supabase = getSupabase();
    if (!supabase) return { data: [], error: { message: "Supabase not configured" } };

    const { data, error } = await supabase
        .from("events")
        .select(`
            id, 
            name, 
            artist_name, 
            slug, 
            date, 
            description,
            venue:venues (
                id,
                city,
                state
            )
        `)
        .order("created_at", { ascending: false })
        .range(skip, skip + limit - 1);

    return { data, error };
}

/**
 * Get a single event by its slug.
 * @param {string} slug 
 * @returns {{ data: any, error: any }}
 */
export async function getEventBySlug(slug) {
    const supabase = getSupabase();
    if (!supabase) return { data: null, error: { message: "Supabase not configured" } };

    const { data, error } = await supabase
        .from("events")
        .select(`
            *,
            venue:venues (*)
        `)
        .eq("slug", slug)
        .single();

    return { data, error };
}