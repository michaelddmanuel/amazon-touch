import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

/** True once the local/hosted Supabase env vars are present. */
export const isSupabaseConfigured = Boolean(url && anonKey);

/**
 * Browser Supabase client. Null until env vars are set so the marketing site and
 * the demo build/run without a backend. Wire reads/writes once `pnpm db:start`
 * is running and `.env.local` is filled in.
 */
export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(url as string, anonKey as string)
  : null;
