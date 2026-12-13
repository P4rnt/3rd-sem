"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AppShell } from "@/components/app-shell";
import { PageHero } from "@/components/page-hero";
import { StudentHijab } from "@/components/illustrations";
import { trackArt } from "@/components/track-art";
import { tracks } from "@/lib/curriculum-data";
import { sitePath } from "@/lib/site-path";
import { useAuth } from "@/lib/supabase/auth-provider";
import { createEducationProfile } from "@/lib/supabase/sync";
import { ArrowRight, Check, CircleAlert, Info, Loader2 } from "lucide-react";

const steps = [
  ["01", "Account", "Email + password", "Ready"],
  ["02", "Student type", "School, Diploma, JEE or NEET", "Ready"],
  ["03", "Education profile", "State → board/branch → semester", "Ready"],
  ["04", "Daily goal", "Minutes per day and target date", "Ready"],
];

const trackDefaults: Record<
  string,
  { label: string; nodePath: string }
> = {
  diploma: {
    label: "Diploma · SBTE Bihar · Mechanical Sem III",
    nodePath: "/learn/diploma/bihar/sbte/mechanical/semester-3",
  },
  board: { label: "School boards · Class 9-12", nodePath: "/learn/board" },
  jee: { label: "JEE Main & Advanced", nodePath: "/learn/jee" },
  neet: { label: "NEET UG", nodePath: "/learn/neet" },
};

export default function OnboardingPage() {
  const router = useRouter();
  const { configured, ready, user, profile } = useAuth();
  const [selected, setSelected] = useState<string>("diploma");
  const [goal, setGoal] = useState("45");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);

  async function save() {
    if (!configured || !user) {
      router.push(sitePath("/login/"));
      return;
    }
    setSaving(true);
    setError("");
    try {
      const supabase = (await import("@/lib/supabase/client")).supabaseBrowser();
      const preset = trackDefaults[selected] ?? trackDefaults.diploma;
      await createEducationProfile(supabase, user.id, {
        track: selected as "diploma" | "board" | "jee" | "neet",
        label: preset.label,
        nodePath: preset.nodePath,
        dailyGoalMinutes: Number(goal) || 45,
      });
      setSaved(true);
      router.push(sitePath("/dashboard/"));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Profile save nahi hui.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <AppShell demo={!user}>
      <main className="sx-content">
        <PageHero
          kicker={
            <>
              <b>ONBOARDING</b> · 4 STEPS · {user ? "SIGNED IN" : "SIGN-IN REQUIRED"}
            </>
          }
          title="Pehle"
          highlight="raasta chunein"
          lede="Ek account mein multiple profiles ho sakte hain — jaise Class 10 CBSE aur Diploma Semester 3. Ek waqt mein sirf ek active profile rehti hai."
          art={<StudentHijab />}
          tint="sage"
        />
{!user && ready && (
          <div className="sx-note sx-note--danger sx-section">
            <CircleAlert size={17} aria-hidden style={{ flex: "0 0 auto" }} />
            <p>
              <b>Not signed in.</b> Track chun sakte hain, par profile save karne
              ke liye{" "}
              <a href={sitePath("/login/")}>
                <b>sign in</b>
              </a>{" "}
              karein.{" "}
              {!configured && "Supabase env vars missing hain."}
            </p>
          </div>
        )}

        {user && (
          <div className="sx-note sx-note--sage sx-section">
            <Check size={17} aria-hidden style={{ flex: "0 0 auto" }} />
            <p>
              Signed in as <b>{profile?.displayName ?? user.email}</b>. Neeche se
              active profile chunein.
            </p>
          </div>
        )}

        <ol className="sx-onboard-steps sx-section">
          {steps.map(([num, title, sub, state]) => (
            <li key={num}>
              <span className="sx-num">{num}</span>
              <span>
                <b>{title}</b>
                <small>{sub}</small>
              </span>
              <span className="sx-pill sx-pill--live">{state}</span>
            </li>
          ))}
        </ol>

        <section className="sx-section" aria-labelledby="pick-title">
          <div className="sx-section-head">
            <div>
              <p className="sx-kicker">STEP 02</p>
              <h2 className="sx-h2" id="pick-title">
                Main kis type ka student hoon?
              </h2>
            </div>
          </div>
          <div className="sx-grid sx-grid--2">
            {tracks.map((track) => {
              const Art = trackArt[track.id];
              const isLive = track.id === "diploma";
              return (
                <button
                  key={track.id}
                  type="button"
                  className={`sx-card sx-choice sx-card--${track.accent}`}
                  aria-pressed={selected === track.id ? "true" : "false"}
                  onClick={() => setSelected(track.id)}
                  style={
                    selected === track.id
                      ? { outline: "3px solid var(--ink)", outlineOffset: 3 }
                      : undefined
                  }
                >
                  <span className="sx-choice-art">
                    <Art />
                  </span>
                  <span style={{ textAlign: "left" }}>
                    <b>{track.label}</b>
                    <small>{track.tagline}</small>
                    <span
                      className={`sx-pill ${isLive ? "sx-pill--live" : "sx-pill--planned"}`}
                      style={{ marginTop: 6 }}
                    >
                      {isLive ? "Content live" : "Planned"}
                    </span>
                  </span>
                  {selected === track.id && (
                    <Check size={17} aria-hidden style={{ marginLeft: "auto" }} />
                  )}
                </button>
              );
            })}
          </div>
        </section>

        <section className="sx-grid sx-grid--dash sx-section">
          <div className="sx-card">
            <p className="sx-kicker">STEP 04 · DAILY GOAL</p>
            <h2 className="sx-h2">Kitne minute roz?</h2>
            <div className="sx-chips" style={{ margin: "12px 0 16px" }}>
              {["20", "30", "45", "60", "90"].map((value) => (
                <button
                  key={value}
                  type="button"
                  className="sx-chip"
                  aria-pressed={goal === value ? "true" : "false"}
                  onClick={() => setGoal(value)}
                >
                  {value} min
                </button>
              ))}
            </div>
            <p className="sx-row-sub">
              Weekly goal {Number(goal) * 7} minutes ban jayega. Planner isko
              daily target ki tarah use karega.
            </p>

            {error && (
              <div className="sx-note sx-note--danger" style={{ marginTop: 14 }}>
                <CircleAlert size={16} aria-hidden style={{ flex: "0 0 auto" }} />
                <p>{error}</p>
              </div>
            )}

            <button
              className="sx-btn sx-btn--primary"
              onClick={save}
              disabled={saving || saved}
              style={{ marginTop: 18 }}
            >
              {saving ? (
                <>
                  <Loader2 className="sx-spin" size={15} /> Saving…
                </>
              ) : saved ? (
                <>
                  <Check size={15} /> Saved
                </>
              ) : (
                <>
                  Profile save karein <ArrowRight size={15} />
                </>
              )}
            </button>
          </div>

          <aside className="sx-card sx-card--butter">
            <p className="sx-kicker">
              <Info size={11} /> IMPORTANT
            </p>
            <h2 className="sx-h2" style={{ fontSize: 22 }}>
              State aur board alag hain
            </h2>
            <p className="sx-lede" style={{ fontSize: 14 }}>
              Ek state mein multiple boards ho sakte hain, isliye dono ko ek
              dropdown mein mix nahi kiya gaya. Diploma mein state → board →
              branch → semester; school mein state → board → class → subject.
            </p>
            <ul className="sx-checklist">
              <li>Board-specific mapping base topic par</li>
              <li>Chapter order aur weightage alag dikhega</li>
              <li>Duplicate content nahi banega</li>
            </ul>
            <a className="sx-btn sx-btn--sm" href={sitePath("/learn/")}>
              <Check size={14} /> Explore tracks
            </a>
          </aside>
        </section>
      </main>
    </AppShell>
  );
}
