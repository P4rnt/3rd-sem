import { createBrowserClient } from "@supabase/ssr";
import type { SupabaseClient } from "@supabase/supabase-js";

let cached: SupabaseClient | null = null;

export const isSupabaseConfigured = () =>
  Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  );

/**
 * Browser client for Supabase Auth and owner-scoped sync.
 *
 * The app is a static export, so the browser talks to Supabase directly using
 * the publishable (anon) key. Row Level Security in `supabase/migrations/` is
 * the access boundary; never add a service-role or secret key here.
 */
export function supabaseBrowser(): SupabaseClient {
  cached ??= createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  ) as SupabaseClient;
  return cached;
}
