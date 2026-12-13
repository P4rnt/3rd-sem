import type { Metadata } from "next";
import { AppShell } from "@/components/app-shell";
import { PageHero } from "@/components/page-hero";
import { StudentLaptop } from "@/components/illustrations";
import { sitePath } from "@/lib/site-path";
import { Brain, ListChecks, RotateCcw, Timer, TriangleAlert } from "lucide-react";

export const metadata: Metadata = {
  title: "Practice · 3rd-sem",
  description:
    "Quiz, flashcard and PYQ practice. Question banks are teacher-authored; the current public site publishes none, so this screen shows the planned structure only.",
};

const modes = [
  {
    icon: ListChecks,
    title: "Topic quiz",
    sub: "10–20 questions per unit, with worked explanations.",
    accent: "sx-card--butter",
    state: "Awaiting question bank",
  },
  {
    icon: Brain,
    title: "Flashcards",
    sub: "Easy / medium / hard scheduling with spaced repetition.",
    accent: "sx-card--lilac",
    state: "Awaiting card deck",
  },
  {
    icon: RotateCcw,
    title: "PYQ set",
    sub: "Previous-year papers grouped by unit and marks.",
    accent: "sx-card--sage",
    state: "Rights check required",
  },
  {
    icon: Timer,
    title: "Chapter test",
    sub: "Timed, marks-based attempt with a result sheet.",
    accent: "sx-card--sky",
    state: "Planned for pilot",
  },
];

export default function PracticePage() {
  return (
    <AppShell demo>
      <main className="sx-content">
        <PageHero
          kicker=<><b>PRACTICE</b> · 0 QUESTIONS PUBLISHED</>
          title="Recall karo,"
          highlight="guess nahi"
          lede="Practice ka structure ready hai. Question bank khaali hai — teacher-authored questions aur verified answer keys ke bina koi quiz publish nahi hoga."
          art={<StudentLaptop />}
          tint="butter"
        />
<div className="sx-note sx-note--danger sx-section">
          <TriangleAlert size={18} aria-hidden style={{ flex: "0 0 auto" }} />
          <p>
            <b>No sample questions shown.</b> Invented questions would look like
            a working bank and mislead students about coverage.
          </p>
        </div>

        <div className="sx-grid sx-grid--2 sx-section">
          {modes.map((mode) => (
            <div key={mode.title} className={`sx-card ${mode.accent}`}>
              <mode.icon size={26} aria-hidden />
              <h2 className="sx-h2" style={{ fontSize: 23, marginTop: 12 }}>
                {mode.title}
              </h2>
              <p className="sx-lede" style={{ fontSize: 14 }}>
                {mode.sub}
              </p>
              <span className="sx-pill sx-pill--planned">{mode.state}</span>
            </div>
          ))}
        </div>

        <section className="sx-grid sx-grid--dash sx-section">
          <div className="sx-card">
            <p className="sx-kicker">PLANNED FLOW</p>
            <h2 className="sx-h2">Ek attempt kaise chalega</h2>
            <ol className="sx-steps">
              {[
                ["01", "Unit chunein", "Live map se unit select karein."],
                ["02", "10 questions", "Mix of recall, application and numerical."],
                ["03", "Answer + explanation", "Har question par worked reason."],
                ["04", "Weak spot update", "Accuracy dashboard aur plan mein jayegi."],
                ["05", "Points", "Accuracy × 10 league score mein add hoga."],
              ].map(([num, title, sub]) => (
                <li key={num}>
                  <span className="sx-num">{num}</span>
                  <span>
                    <b>{title}</b>
                    <small>{sub}</small>
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <aside className="sx-card sx-card--butter">
            <p className="sx-kicker">NOTES</p>
            <h2 className="sx-h2" style={{ fontSize: 22 }}>
              Anti-cheat from day one
            </h2>
            <ul className="sx-checklist">
              <li>Attempt limits per question set</li>
              <li>Timing checks for suspicious bursts</li>
              <li>Admin moderation on league entries</li>
              <li>Display names only on leaderboards</li>
            </ul>
            <a
              className="sx-btn sx-btn--sm"
              href={sitePath("/leaderboard")}
              style={{ marginTop: 14 }}
            >
              See the league model
            </a>
          </aside>
        </section>
      </main>
    </AppShell>
  );
}
