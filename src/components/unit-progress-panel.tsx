"use client";

import { useEffect, useState } from "react";
import { Check, CircleAlert, Cloud, Loader2 } from "lucide-react";
import { useAuth } from "@/lib/supabase/auth-provider";
import {
  fetchActiveProfile,
  fetchUnitProgress,
  syncWeeklyStats,
  upsertUnitProgress,
} from "@/lib/supabase/sync";
import { sitePath } from "@/lib/site-path";

/**
 * Real progress control for one curriculum unit.
 *
 * Signed-in learners write to `unit_progress`; guests see a disabled control
 * with the reason stated, never a fake "saved" state.
 */
export function UnitProgressPanel({
  track,
  subjectKey,
  unitKey,
  unitLabel,
}: {
  track: "diploma" | "board" | "jee" | "neet";
  subjectKey: string;
  unitKey: string;
  unitLabel: string;
}) {
  const { configured, ready, user } = useAuth();
  const [percent, setPercent] = useState<number>(0);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [profileId, setProfileId] = useState<string | null>(null);

  useEffect(() => {
    if (!ready) return;
    if (!configured || !user) {
      setLoading(false);
      return;
    }
    let active = true;
    (async () => {
      try {
        const supabase = (await import("@/lib/supabase/client")).supabaseBrowser();
        const profile = await fetchActiveProfile(supabase, user.id);
        if (!active) return;
        setProfileId(profile?.id ?? null);
        if (profile) {
          const rows = await fetchUnitProgress(supabase, user.id, profile.id);
          const mine = rows.find(
            (row) => row.subject_key === subjectKey && row.unit_key === unitKey,
          );
          if (active) setPercent(mine?.percent ?? 0);
        }
      } catch (err) {
        if (active) setError(err instanceof Error ? err.message : "Load failed.");
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [ready, configured, user, subjectKey, unitKey]);

  async function mark(nextPercent: number) {
    if (!configured || !user) return;
    setSaving(true);
    setError("");
    try {
      const supabase = (await import("@/lib/supabase/client")).supabaseBrowser();
      let targetProfile = profileId;
      if (!targetProfile) {
        setError(
          "Pehle onboarding me apna track save karein, phir progress likhega.",
        );
        setSaving(false);
        return;
      }
      await upsertUnitProgress(supabase, user.id, targetProfile, {
        track,
        subjectKey,
        unitKey,
        percent: nextPercent,
      });
      if (nextPercent > percent) {
        await syncWeeklyStats(
          supabase,
          user.id,
          0,
          nextPercent >= 100 ? 1 : 0,
        );
      }
      setPercent(nextPercent);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Save failed.");
    } finally {
      setSaving(false);
    }
  }

  if (!ready || loading) {
    return (
      <div className="sx-card sx-card--flat" style={{ display: "grid", placeItems: "center", padding: 22 }}>
        <Loader2 className="sx-spin" size={18} aria-hidden />
      </div>
    );
  }

  if (!configured || !user) {
    return (
      <div className="sx-card sx-card--flat">
        <p className="sx-kicker">YOUR PROGRESS</p>
        <h2 className="sx-h2" style={{ fontSize: 22 }}>
          Sign in to save
        </h2>
        <p className="sx-lede" style={{ fontSize: 14 }}>
          Is unit ka progress cloud me save karne ke liye sign in karein. Bina
          account ke status readonly hai.
        </p>
        <a className="sx-btn sx-btn--sm sx-btn--primary" href={sitePath("/login/")}>
          Sign in
        </a>
      </div>
    );
  }

  return (
    <div className="sx-card sx-card--flat">
      <p className="sx-kicker">
        <Cloud size={11} /> SYNCED TO YOUR ACCOUNT
      </p>
      <h2 className="sx-h2" style={{ fontSize: 22, marginBottom: 8 }}>
        {unitLabel}
      </h2>
      <div className="sx-progress" aria-hidden style={{ marginBottom: 8 }}>
        <span style={{ width: `${percent}%` }} />
      </div>
      <p className="sx-row-sub" style={{ marginBottom: 12 }}>
        {percent}% complete{percent >= 100 ? " · Unit done 🎉" : ""}
      </p>

      {error && (
        <div className="sx-note sx-note--danger" style={{ marginBottom: 12 }}>
          <CircleAlert size={15} aria-hidden style={{ flex: "0 0 auto" }} />
          <p>{error}</p>
        </div>
      )}

      <div className="sx-chips">
        {[25, 50, 75, 100].map((value) => (
          <button
            key={value}
            type="button"
            className="sx-chip"
            aria-pressed={percent >= value ? "true" : "false"}
            disabled={saving || percent >= value}
            onClick={() => mark(value)}
          >
            {percent >= value ? <Check size={12} /> : null} {value}%
          </button>
        ))}
        {percent > 0 && (
          <button
            type="button"
            className="sx-chip"
            disabled={saving}
            onClick={() => mark(0)}
            style={{ color: "var(--danger)" }}
          >
            Reset
          </button>
        )}
      </div>
      {saving && (
        <p className="sx-row-sub" style={{ marginTop: 10 }}>
          <Loader2 className="sx-spin" size={12} aria-hidden /> Saving…
        </p>
      )}
    </div>
  );
}
