import { createClient } from "@supabase/supabase-js";

/**
 * Supabase client singleton.
 * Uses NEXT_PUBLIC_ prefix so it's accessible in browser (client components).
 *
 * Setup:
 * 1. Buat project di https://supabase.com
 * 2. Copy Project URL + anon key ke .env.local
 * 3. Jalankan supabase-schema.sql di SQL Editor Supabase
 */
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn(
    "[FLORÈ Supabase] NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY " +
    "not set. Supabase features will be disabled until .env.local is configured."
  );
}

// Singleton — module-level instance so it's shared across the app
export const supabase =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : (null as never);
