import { createClient } from "@supabase/supabase-js";

// Like a Lovable export: the Supabase URL and anon key come from VITE_* variables and are
// baked into the public bundle at build time. In this test project both are FAKE and point to
// a .invalid host, so nothing is ever contacted. Creating the client makes no network call.
const url = import.meta.env.VITE_SUPABASE_URL || "https://appcloud-fake-project.supabase.invalid";
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || "appcloud-fake-anon-key-not-a-real-key";

export const supabase = createClient(url, anonKey, { auth: { persistSession: false } });
export const supabaseUrl = url;
