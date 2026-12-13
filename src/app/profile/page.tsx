import type { Metadata } from "next";
import { AppShell } from "@/components/app-shell";
import { PageHero } from "@/components/page-hero";
import { StudentHijab } from "@/components/illustrations";
import { demoState } from "@/lib/demo-data";
import { tracks } from "@/lib/curriculum-data";
import { sitePath } from "@/lib/site-path";
import { Languages, LogOut, Moon, ShieldCheck, UserRound } from "lucide-react";

export const metadata = {
  title: "Profile & settings · 3rd-sem",
  description:
    "Learner profile, active education profile, language preference and privacy controls.",
};

const languages = [
  ["English", "Default UI language"],
  ["हिन्दी", "Hindi labels and explanations"],
  ["Hinglish", "Mixed — current default tone"],
];

const privacy = [
  "Only display name appears on leaderboards",
  "No phone number or email is ever public",
  "Data export and deletion are planned before public beta",
  "Parent/teacher views are opt-in, never default",
];

export default function ProfilePage() {
  const learner = demoState;

  return (
    <AppShell demo>
      <main className="sx-content">
        <PageHero
          kicker=<><b>PROFILE</b> · LOCAL DEMO · NOT SIGNED IN</>
          title="Tumhara"
          highlight="account"
          lede="Profile, education profiles, language aur privacy settings ek jagah."
          art={<StudentHijab />}
          tint="blush"
        />
<div className="sx-grid sx-grid--dash sx-section">
          <div>
            <section className="sx-card sx-section">
              <div className="sx-profile-head">
                <span className="sx-avatar" aria-hidden>
                  {learner.name.charAt(0)}
                </span>
                <div>
                  <h2 className="sx-h2" style={{ fontSize: 24, margin: 0 }}>
                    {learner.name}
                  </h2>
                  <p className="sx-row-sub">
                    Diploma · SBTE Bihar · Mechanical Sem III
                  </p>
                </div>
                <span className="sx-pill sx-pill--demo">Demo</span>
              </div>
              <div className="sx-grid sx-grid--3" style={{ marginTop: 18 }}>
                <div className="sx-stat" style={{ background: "var(--butter-soft)" }}>
                  <b>{learner.streakDays}d</b>
                  <small>Streak</small>
                </div>
                <div className="sx-stat" style={{ background: "var(--sage-soft)" }}>
                  <b>{learner.completedChapters.length}</b>
                  <small>Units done</small>
                </div>
                <div className="sx-stat" style={{ background: "var(--sky-soft)" }}>
                  <b>{Math.round((learner.weeklyMinutes / learner.weeklyGoalMinutes) * 100)}%</b>
                  <small>Weekly goal</small>
                </div>
              </div>
            </section>

            <section className="sx-card sx-section" aria-labelledby="profiles-title">
              <p className="sx-kicker">
                <UserRound size={11} /> MULTIPLE PROFILES
              </p>
              <h2 className="sx-h2" id="profiles-title" style={{ fontSize: 22 }}>
                Education profiles
              </h2>
              <div className="sx-list">
                <div className="sx-row">
                  <span className="sx-bullet is-live" aria-hidden />
                  <span className="sx-row-title">
                    Diploma · SBTE Bihar · Mechanical Sem III
                    <span className="sx-row-sub">Active profile</span>
                  </span>
                  <span className="sx-pill sx-pill--live">Active</span>
                </div>
                <div className="sx-row" style={{ opacity: 0.62 }}>
                  <span className="sx-bullet" aria-hidden />
                  <span className="sx-row-title">
                    Add another profile
                    <span className="sx-row-sub">
                      School, JEE or NEET profile in the same account
                    </span>
                  </span>
                  <span className="sx-pill sx-pill--planned">Planned</span>
                </div>
              </div>
              <a
                className="sx-btn sx-btn--sm"
                href={sitePath("/onboarding")}
                style={{ marginTop: 14 }}
              >
                Manage tracks
              </a>
            </section>

            <section className="sx-card sx-section" aria-labelledby="lang-title">
              <p className="sx-kicker">
                <Languages size={11} /> LANGUAGE
              </p>
              <h2 className="sx-h2" id="lang-title" style={{ fontSize: 22 }}>
                App language
              </h2>
              <div className="sx-chips" style={{ marginTop: 10 }}>
                {languages.map(([label, sub], index) => (
                  <button
                    key={label}
                    type="button"
                    className="sx-chip"
                    aria-pressed={index === 2 ? "true" : "false"}
                    title={sub}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <p className="sx-row-sub" style={{ marginTop: 10 }}>
                Language switching is wired through the i18n copy file; complete
                Hindi translation is still in progress.
              </p>
            </section>

            <section className="sx-card sx-section" aria-labelledby="prefs-title">
              <p className="sx-kicker">PREFERENCES</p>
              <h2 className="sx-h2" id="prefs-title" style={{ fontSize: 22 }}>
                Study settings
              </h2>
              <div className="sx-list">
                {[
                  ["Daily goal", `${learner.weeklyGoalMinutes / 7} min per day`],
                  ["Theme", "Light (dark mode planned)"],
                  ["Exam date", "Set in planner"],
                  ["Reminders", "Push notifications planned"],
                ].map(([label, value]) => (
                  <div className="sx-row" key={label}>
                    <span className="sx-row-title">
                      {label}
                      <span className="sx-row-sub">{value}</span>
                    </span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <aside>
            <section className="sx-card sx-card--sage sx-section">
              <p className="sx-kicker">
                <ShieldCheck size={11} /> PRIVACY
              </p>
              <h2 className="sx-h2" style={{ fontSize: 22 }}>
                Data rules
              </h2>
              <ul className="sx-checklist">
                {privacy.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <a
                className="sx-btn sx-btn--sm"
                href={sitePath("/privacy")}
                style={{ marginTop: 14 }}
              >
                Read the policy
              </a>
            </section>

            <section className="sx-card sx-section">
              <p className="sx-kicker">
                <Moon size={11} /> APPEARANCE
              </p>
              <h2 className="sx-h2" style={{ fontSize: 22 }}>
                Dark mode
              </h2>
              <p className="sx-lede" style={{ fontSize: 14 }}>
                Tokens are already isolated in `brand-tokens.css`, so a dark
                palette can be added without touching layout code.
              </p>
              <span className="sx-pill sx-pill--planned">Planned</span>
            </section>

            <section className="sx-card sx-card--blush sx-section">
              <p className="sx-kicker">
                <LogOut size={11} /> SESSION
              </p>
              <h2 className="sx-h2" style={{ fontSize: 22 }}>
                Not signed in
              </h2>
              <p className="sx-lede" style={{ fontSize: 14 }}>
                This prototype keeps demo state in your browser only. Clearing
                site data resets it.
              </p>
              <a className="sx-btn sx-btn--sm sx-btn--ink" href={sitePath("/login")}>
                Sign in
              </a>
            </section>

            <section className="sx-card sx-card--flat">
              <p className="sx-kicker">TRACK SWITCHER</p>
              <div className="sx-list">
                {tracks.map((track) => (
                  <a
                    key={track.id}
                    className="sx-row"
                    href={sitePath(`/learn/${track.id}`)}
                  >
                    <span className="sx-row-title">{track.label}</span>
                    <span
                      className={`sx-pill ${track.id === "diploma" ? "sx-pill--live" : "sx-pill--planned"}`}
                      style={{ marginLeft: "auto" }}
                    >
                      {track.id === "diploma" ? "Live" : "Planned"}
                    </span>
                  </a>
                ))}
              </div>
            </section>
          </aside>
        </div>
      </main>
    </AppShell>
  );
}
