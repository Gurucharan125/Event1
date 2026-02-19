"use server";


import { createVenue, getVenues } from "@/lib/models/venue";
import { createEvent, getEvents, getEventBySlug } from "@/lib/models/event";

function slugify(text) {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')     // Replace spaces with -
    .replace(/[^\w-]+/g, '')  // Remove all non-word chars
    .replace(/--+/g, '-');    // Replace multiple - with single -
}

export async function createVenueAction(prevState, formData) {
  const venue_name = String(formData.get("venue_name") ?? "").trim();
  const address = String(formData.get("address") ?? "").trim();
  const zip_code = String(formData.get("zip_code") ?? "").trim();
  const state = String(formData.get("state") ?? "").trim();
  const city = String(formData.get("city") ?? "").trim();

  const errors = {};
  if (!address) errors.address = "Address is required";
  if (!zip_code) {
    errors.zip_code = "Zip code is required";
  } else if (!/^\d{6}$/.test(zip_code)) {
    errors.zip_code = "Zip code must be exactly 6 digits";
  }
  if (!state) errors.state = "State is required";
  if (!city) errors.city = "City is required";

  if (Object.keys(errors).length > 0) {
    return { error: "Please fix the validation errors.", errors };
  }

  const venue = { venue_name, address, zip_code, state, city };
  const { data, error } = await createVenue(venue);
  if (error) {
    const msg = error?.message ?? error?.error_description ?? JSON.stringify(error);
    console.error("[createVenueAction] Supabase error:", error);
    // If it's a schema cache error specifically about zip_code, we can map it
    const fieldErrors = {};
    if (msg.includes("zip_code")) fieldErrors.zip_code = msg;
    return { error: msg, errors: fieldErrors };
  }
  console.log("[createVenueAction] Success, venue id:", data?.id);
  return { success: true, venue: data, errors: {} };
}

export async function createEventAction(prevState, formData) {
  const name = String(formData.get('name') ?? '').trim();
  const artist_name = String(formData.get('artist_name') ?? '').trim();
  const venue_id = String(formData.get('venue_id') ?? '').trim();
  const date = String(formData.get('date') ?? '').trim();
  const description = String(formData.get('description') ?? '').trim();

  const errors = {};
  if (!name) errors.name = 'Event name is required';
  if (!artist_name) errors.artist_name = 'Artist name is required';
  if (!venue_id) errors.venue_id = 'Venue is required';
  if (!date) errors.date = 'Date is required';

  if (Object.keys(errors).length > 0) {
    return { error: 'Please fix the validation errors.', errors };
  }

  // Generate slug from event name
  const slug = `${slugify(name)}-${Date.now().toString().slice(-4)}`;

  const event = { name, artist_name, slug, venue_id, date, description };
  const { data, error } = await createEvent(event);

  if (error) {
    const msg = error?.message ?? JSON.stringify(error);
    console.error('[createEventAction] Supabase error:', error);
    return { error: msg };
  }

  return { success: true, event: data, errors: {} };
}

export async function getEventsAction(page = 1, limit = 6) {
  const skip = (page - 1) * limit;
  const { data, error } = await getEvents(skip, limit);

  if (error) {
    return { error: error.message };
  }

  return { events: data };
}

export async function getEventAction(slug) {
  const { data, error } = await getEventBySlug(slug);

  if (error) {
    return { error: error.message };
  }

  return { event: data };
}


