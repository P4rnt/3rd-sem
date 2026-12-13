import type { SupabaseClient } from "@supabase/supabase-js";

/**
 * Cloud sync for learner progress.
 *
 * Every function is scoped to the signed-in user. RLS enforces the same rule on
 * the server, so a bug here still cannot read another learner's rows. When the
 * network is unavailable the caller keeps working from local state — sync is
 * best-effort, never a blocking dependency.
 */

export type TrackId = "diploma" | "board" | "jee" | "neet";

export type EducationProfileRow = {
  id: string;
  track: TrackId;
  label: string;
  node_path: string;
  is_active: boolean;
  daily_goal_minutes: number;
  exam_date: string | null;
};

export type UnitProgressRow = {
  track: TrackId;
  subject_key: string;
  unit_key: string;
  percent: number;
  quiz_accuracy: number | null;
  last_opened_at: string | null;
  completed_at: string | null;
};

export type WeeklyStatRow = {
  display_name: string;
  points: number;
  minutes: number;
  streak_days: number;
  rank: number;
};

/** ISO date for the Monday of the current week, used as the weekly key. */
export function weekStart(date = new Date()): string {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const day = d.getUTCDay();
  const diff = day === 0 ? 6 : day - 1; // Monday = start of week
  d.setUTCDate(d.getUTCDate() - diff);
  return d.toISOString().slice(0, 10);
}

export async function fetchActiveProfile(
  supabase: SupabaseClient,
  userId: string,
): Promise<EducationProfileRow | null> {
  const { data, error } = await supabase
    .from("education_profiles")
    .select("id, track, label, node_path, is_active, daily_goal_minutes, exam_date")
    .eq("user_id", userId)
    .eq("is_active", true)
    .maybeSingle();
  if (error) throw error;
  return (data as EducationProfileRow | null) ?? null;
}

export async function createEducationProfile(
  supabase: SupabaseClient,
  userId: string,
  input: {
    track: TrackId;
    label: string;
    nodePath: string;
    dailyGoalMinutes?: number;
  },
): Promise<EducationProfileRow> {
  // Deactivate first so the partial unique index never trips.
  await supabase
    .from("education_profiles")
    .update({ is_active: false })
    .eq("user_id", userId)
    .eq("is_active", true);

  const { data, error } = await supabase
    .from("education_profiles")
    .insert({
      user_id: userId,
      track: input.track,
      label: input.label,
      node_path: input.nodePath,
      is_active: true,
      daily_goal_minutes: input.dailyGoalMinutes ?? 45,
    })
    .select("id, track, label, node_path, is_active, daily_goal_minutes, exam_date")
    .single();
  if (error) throw error;
  return data as EducationProfileRow;
}

export async function fetchUnitProgress(
  supabase: SupabaseClient,
  userId: string,
  profileId: string,
): Promise<UnitProgressRow[]> {
  const { data, error } = await supabase
    .from("unit_progress")
    .select("track, subject_key, unit_key, percent, quiz_accuracy, last_opened_at, completed_at")
    .eq("user_id", userId)
    .eq("education_profile_id", profileId)
    .order("updated_at", { ascending: false });
  if (error) throw error;
  return (data ?? []) as UnitProgressRow[];
}

export async function upsertUnitProgress(
  supabase: SupabaseClient,
  userId: string,
  profileId: string,
  row: {
    track: TrackId;
    subjectKey: string;
    unitKey: string;
    percent: number;
    quizAccuracy?: number | null;
  },
): Promise<void> {
  const now = new Date().toISOString();
  const { error } = await supabase.from("unit_progress").upsert(
    {
      user_id: userId,
      education_profile_id: profileId,
      track: row.track,
      subject_key: row.subjectKey,
      unit_key: row.unitKey,
      percent: Math.max(0, Math.min(100, Math.round(row.percent))),
      quiz_accuracy: row.quizAccuracy ?? null,
      last_opened_at: now,
      completed_at: row.percent >= 100 ? now : null,
      updated_at: now,
    },
    {
      onConflict: "user_id,education_profile_id,track,subject_key,unit_key",
    },
  );
  if (error) throw error;
}

export async function recordStudySession(
  supabase: SupabaseClient,
  userId: string,
  input: {
    profileId?: string | null;
    subjectKey?: string | null;
    unitKey?: string | null;
    minutes: number;
    kind: "lesson" | "quiz" | "flashcards" | "focus";
    points: number;
  },
): Promise<void> {
  const { error } = await supabase.from("study_sessions").insert({
    user_id: userId,
    education_profile_id: input.profileId ?? null,
    subject_key: input.subjectKey ?? null,
    unit_key: input.unitKey ?? null,
    minutes: Math.max(0, Math.min(600, Math.round(input.minutes))),
    kind: input.kind,
    points: Math.max(0, Math.round(input.points)),
    ended_at: new Date().toISOString(),
  });
  if (error) throw error;
}

/**
 * Recompute this week's aggregate for the signed-in learner.
 * Points and minutes are summed from sessions so the leaderboard cannot be
 * inflated by a client sending a hand-made total.
 */
export async function syncWeeklyStats(
  supabase: SupabaseClient,
  userId: string,
  streakDays: number,
  unitsCompleted: number,
): Promise<void> {
  const start = weekStart();
  const since = `${start}T00:00:00.000Z`;

  const { data, error } = await supabase
    .from("study_sessions")
    .select("minutes, points")
    .eq("user_id", userId)
    .gte("started_at", since);
  if (error) throw error;

  const totals = (data ?? []).reduce(
    (acc, row: { minutes: number; points: number }) => ({
      minutes: acc.minutes + (row.minutes ?? 0),
      points: acc.points + (row.points ?? 0),
    }),
    { minutes: 0, points: 0 },
  );

  const { error: upsertError } = await supabase.from("weekly_stats").upsert(
    {
      user_id: userId,
      week_start: start,
      minutes: totals.minutes,
      points: totals.points,
      streak_days: streakDays,
      units_completed: unitsCompleted,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "user_id,week_start" },
  );
  if (upsertError) throw upsertError;
}

export async function fetchWeeklyLeaderboard(
  supabase: SupabaseClient,
  start = weekStart(),
  limit = 20,
): Promise<WeeklyStatRow[]> {
  const { data, error } = await supabase
    .from("leaderboard_weekly")
    .select("display_name, points, minutes, streak_days, rank")
    .eq("week_start", start)
    .order("rank", { ascending: true })
    .limit(limit);
  if (error) throw error;
  return (data ?? []) as WeeklyStatRow[];
}
