# Supabase project state

Live project: **3rd-sem** (`gbrmeyndliitmxhhqydj`), region `ap-south-1`, free plan.

> The organisation already held two projects, so the free-tier limit blocked a
> third. This project was empty (0 tables in `public`, 0 auth users,
> 0 storage objects) and was renamed from its default name to `3rd-sem`
> instead of creating a duplicate.

## Migrations applied

| File | Applied | What it does |
|---|---|---|
| `202612110001_initial_learning_spaces.sql` | 2026-12-13 | Profiles, learning spaces, source documents, progress, content staff, course/unit outlines, human lessons and questions |
| `202612110002_rls_policies_and_storage.sql` | 2026-12-13 | RLS policies for the above plus the private `syllabus-files` bucket (PDF only, 15 MB cap) |
| `202612130003_app_sync_tables.sql` | 2026-12-13 | `handle_new_user` trigger, education profiles, unit progress, study sessions, weekly stats and the public-safe `leaderboard_weekly` view |

## Auth configuration

| Setting | Value |
|---|---|
| Site URL | `https://p4rnt.github.io/3rd-sem` |
| Redirect allow list | Local `:3000` / `:3001` plus the GitHub Pages base path |
| Email signup | Enabled |
| Email confirmation | Required (project default) |
| Phone auth | Disabled |
| JWT expiry | 3600 s, refresh-token rotation on |

Email confirmation is on, so a new signup must click the link before signing
in. To test locally without waiting for mail, either confirm the user in the
dashboard or temporarily set `mailer_autoconfirm` to true through the auth
config API.

## Verified behaviour

Both checks ran against the live database as the `authenticated` role, which is
exactly how PostgREST evaluates RLS:

- **Signup trigger** — inserting an `auth.users` row created the matching
  `public.profiles` row with the display name from user metadata.
- **Owner isolation** — user A saw 1 `unit_progress` row; user B saw 0 of the
  same table and only their own profile row.
- **Cross-user write** — user B's insert claiming A's `user_id` was rejected by
  RLS, and B still saw 0 rows afterwards.
- **Leaderboard view** — returned `week_start, display_name, points, minutes,
  streak_days, rank` only. No `user_id` or email is exposed.

The two simulated users were deleted afterwards; `auth.users` is back to 0.

## Environment variables

`src/lib/supabase/client.ts` reads:

```
NEXT_PUBLIC_SUPABASE_URL=https://gbrmeyndliitmxhhqydj.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=<publishable key>
```

Use the **publishable** key (`sb_publishable_…`). Never put the
`service_role`/secret key in client code or in the repository.

`.env.local` holds these locally and is gitignored. The GitHub Pages workflow
needs them as repository variables or secrets named the same way before auth
works on the deployed site.

## Still open

- Storage-based PDF upload UI is not wired; the bucket and policies exist.
- Password reset flow is not built.
- Weekly points are recomputed client-side from `study_sessions`; move that
  into a scheduled function before launch so a tampered client cannot inflate
  the league.
