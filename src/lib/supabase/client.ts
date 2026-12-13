import { createBrowserClient } from "@supabase/ssr";

let cached: ReturnType<typeof createBrowserClient> | null = null;

export const isSupabaseConfigured = () =>
  Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  );

/**
 * Browser client for Supabase Auth only.
 *
 * The app is a static export, so the browser talks to Supabase directly using
 * the anon key. Row Level Security in `supabase/migrations/` is the access
 * boundary; never add a service-role key here.
 */
export function supabaseBrowser() {
  if (!isSupabaseConfigured()) return null as never;
  cached ??= createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  );
  return cached;
}
