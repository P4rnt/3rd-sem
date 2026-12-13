import type { Metadata } from "next";
import { AppShell } from "@/components/app-shell";
import { trackArt } from "@/components/track-art";
import { tracks } from "@/lib/curriculum-data";
import { sitePath } from "@/lib/site-path";
import { ArrowRight, Check, Info } from "lucide-react";

export const metadata: Metadata = {
  title: "Choose your track · 3rd-sem",
  description:
    "Pick a track, then state, board or branch to reach your unit maps. Multiple education profiles can live under one account.",
};

const steps = [
  ["01", "Account", "Email or phone + language", "Planned"],
  ["02", "Student type", "School, Diploma, JEE or NEET", "Ready"],
  ["03", "Education profile", "State → board/branch → semester", "Ready"],
  ["04", "Daily goal", "Minutes per day and target date", "Planned"],
];

export default function OnboardingPage() {
  return (
    <AppShell demo>
      <main className="sx-content">
        <p className="sx-kicker">
          <b>ONBOARDING</b> · 4 STEPS · 2 READY
        </p>
        <h1 className="sx-display">
          Pehle <span className="sx-hl">raasta</span> chunein
        </h1>
        <p className="sx-lede">
          Ek account mein multiple profiles ho sakte hain — jaise Class 10 CBSE
          aur Diploma Semester 3. Ek waqt mein sirf ek active profile rehti hai,
          taaki dashboard saaf rahe.
        </p>

        <ol className="sx-onboard-steps sx-section">
          {steps.map(([num, title, sub, state]) => (
            <li key={num}>
              <span className="sx-num">{num}</span>
              <span>
                <b>{title}</b>
                <small>{sub}</small>
              </span>
              <span
                className={`sx-pill ${state === "Ready" ? "sx-pill--live" : "sx-pill--planned"}`}
              >
                {state}
              </span>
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
              return (
                <a
                  key={track.id}
                  className={`sx-card sx-choice sx-card--${track.accent}`}
                  href={sitePath(`/learn/${track.id}`)}
                >
                  <span className="sx-choice-art">
                    <Art />
                  </span>
                  <span>
                    <b>{track.label}</b>
                    <small>{track.tagline}</small>
                  </span>
                  <ArrowRight size={17} aria-hidden style={{ marginLeft: "auto" }} />
                </a>
              );
            })}
          </div>
        </section>

        <section className="sx-grid sx-grid--dash sx-section">
          <div className="sx-card">
            <p className="sx-kicker">STEP 03 · EXAMPLE PATHS</p>
            <h2 className="sx-h2">Profile kaise banegi</h2>
            <table className="sx-table">
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Path</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Diploma", "Bihar → SBTE → Mechanical → Semester III", "Live"],
                  ["Boards", "Bihar Board → Class 10 → Science", "Planned"],
                  ["JEE", "JEE → Physics → Mechanics", "Planned"],
                  ["NEET", "NEET → Biology → Class 11", "Planned"],
                ].map(([student, path, state]) => (
                  <tr key={student}>
                    <td>
                      <b>{student}</b>
                    </td>
                    <td>{path}</td>
                    <td>
                      <span
                        className={`sx-pill ${state === "Live" ? "sx-pill--live" : "sx-pill--planned"}`}
                      >
                        {state}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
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
            <a className="sx-btn sx-btn--sm" href={sitePath("/learn")}>
              <Check size={14} /> Explore tracks
            </a>
          </aside>
        </section>
      </main>
    </AppShell>
  );
}
