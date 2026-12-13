import { AppShell } from "@/components/app-shell";
import { Squiggle } from "@/components/track-art";
import { sitePath } from "@/lib/site-path";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  Flame,
  ListChecks,
  Play,
  Target,
  TriangleAlert,
} from "lucide-react";
import { demoState, leagueRows, pointWeights } from "@/lib/demo-data";

export const metadata = { title: "Dashboard · 3rd-sem" };

export default function DashboardPage() {
  const learner = demoState;
  const goalPercent = Math.min(
    100,
    Math.round((learner.weeklyMinutes / learner.weeklyGoalMinutes) * 100),
  );
  const myRank = leagueRows.find((row) => row.you);

  return (
    <AppShell demo>
      <main className="sx-content">
        <div className="sx-section-head">
          <div>
            <p className="sx-kicker">
              <b>MONDAY · SEM III</b> · SBTE BIHAR
            </p>
            <h1 className="sx-display" style={{ fontSize: "clamp(30px,4vw,44px)" }}>
              Namaste, {learner.name.split(" ")[0]}
              <span className="sx-hl">.</span>
            </h1>
            <p className="sx-hand">Aaj ka target: 3 lessons aur 1 quiz.</p>
            <Squiggle className="sx-squiggle" />
          </div>
          <a className="sx-btn sx-btn--primary" href={sitePath("/learn")}>
            Continue learning <ArrowRight size={16} />
          </a>
        </div>

        <div className="sx-grid sx-grid--4 sx-section">
          <div className="sx-stat" style={{ background: "var(--butter-soft)" }}>
            <b>{learner.streakDays}</b>
            <small>
              <Flame size={11} style={{ display: "inline", verticalAlign: "-1px" }} />{" "}
              Day streak
            </small>
          </div>
          <div className="sx-stat" style={{ background: "var(--lilac-soft)" }}>
            <b>{learner.weeklyMinutes}</b>
            <small>Minutes this week</small>
          </div>
          <div className="sx-stat" style={{ background: "var(--sage-soft)" }}>
            <b>
              {myRank?.rank ?? "—"}
              <span style={{ fontSize: 15, letterSpacing: 0 }}>/ {leagueRows.length}</span>
            </b>
            <small>League position</small>
          </div>
          <div className="sx-stat" style={{ background: "var(--sky-soft)" }}>
            <b>{learner.completedChapters.length}</b>
            <small>Units completed</small>
          </div>
        </div>

        <div className="sx-grid sx-grid--dash">
          <div>
            <section className="sx-section" aria-labelledby="continue-title">
              <div className="sx-section-head">
                <div>
                  <p className="sx-kicker">PICK UP WHERE YOU LEFT</p>
                  <h2 className="sx-h2" id="continue-title">
                    Continue learning
                  </h2>
                </div>
                <a href={sitePath("/learn")}>All tracks</a>
              </div>
              <div className="sx-list">
                {learner.topicProgress.map((topic) => (
                  <a
                    key={topic.label}
                    className="sx-card sx-card--flat sx-continue"
                    href={sitePath(topic.href)}
                  >
                    <span className="sx-continue-icon">
                      <Play size={18} aria-hidden />
                    </span>
                    <span className="sx-row-title">
                      {topic.label}
                      <span className="sx-row-sub">{topic.sub}</span>
                    </span>
                    <span className="sx-continue-progress">
                      <span className="sx-progress">
                        <span style={{ width: `${topic.percent}%` }} />
                      </span>
                      <small>{topic.percent}%</small>
                    </span>
                  </a>
                ))}
              </div>
            </section>

            <section className="sx-section" aria-labelledby="plan-title">
              <div className="sx-section-head">
                <div>
                  <p className="sx-kicker">TODAY · 3 ITEMS</p>
                  <h2 className="sx-h2" id="plan-title">
                    Today’s plan
                  </h2>
                </div>
                <a href={sitePath("/planner")}>Open planner</a>
              </div>
              <div className="sx-grid sx-grid--3">
                <div className="sx-bubble">
                  <span className="sx-pill sx-pill--live">
                    <BookOpen size={11} /> Lesson
                  </span>
                  <h3 className="sx-h3" style={{ marginTop: 10 }}>
                    Simple stress and strain
                  </h3>
                  <p className="sx-row-sub">Strength of Materials · Unit 2</p>
                  <a
                    className="sx-btn sx-btn--sm"
                    href={sitePath(
                      "/learn/diploma/bihar/sbte/mechanical/semester-3/2425303-strength/u2",
                    )}
                  >
                    Start 20 min
                  </a>
                </div>
                <div className="sx-bubble">
                  <span className="sx-pill sx-pill--demo">
                    <ListChecks size={11} /> Quiz
                  </span>
                  <h3 className="sx-h3" style={{ marginTop: 10 }}>
                    Material science recall
                  </h3>
                  <p className="sx-row-sub">10 questions · 12 min</p>
                  <a
                    className="sx-btn sx-btn--sm"
                    href={sitePath("/practice")}
                  >
                    Attempt
                  </a>
                </div>
                <div className="sx-bubble">
                  <span className="sx-pill sx-pill--soon">
                    <Target size={11} /> Cards
                  </span>
                  <h3 className="sx-h3" style={{ marginTop: 10 }}>
                    20 flashcards due
                  </h3>
                  <p className="sx-row-sub">Spaced repetition · today</p>
                  <a className="sx-btn sx-btn--sm" href={sitePath("/practice")}>
                    Revise
                  </a>
                </div>
              </div>
            </section>

            <section className="sx-section" aria-labelledby="weak-title">
              <div className="sx-section-head">
                <div>
                  <p className="sx-kicker">BASED ON QUIZ ACCURACY</p>
                  <h2 className="sx-h2" id="weak-title">
                    Weak areas
                  </h2>
                </div>
                <a href={sitePath("/progress")}>Full report</a>
              </div>
              <div className="sx-note sx-note--danger">
                <TriangleAlert size={18} aria-hidden style={{ flex: "0 0 auto" }} />
                <p>
                  <b>Rotational motion</b> accuracy 42% across 2 attempts.{" "}
                  <a href={sitePath("/practice")}>Practice 10 questions →</a>
                </p>
              </div>
              <div className="sx-note sx-note--lilac" style={{ marginTop: 10 }}>
                <CalendarDays size={18} aria-hidden style={{ flex: "0 0 auto" }} />
                <p>
                  <b>Revision due:</b> Metal forming processes (last reviewed 9
                  days ago). <a href={sitePath("/planner")}>Add to Friday →</a>
                </p>
              </div>
            </section>
          </div>

          <aside>
            <section className="sx-card sx-card--butter sx-section" aria-labelledby="goal-title">
              <p className="sx-kicker">WEEKLY GOAL</p>
              <h2 className="sx-h2" id="goal-title" style={{ fontSize: 24 }}>
                {learner.weeklyMinutes} / {learner.weeklyGoalMinutes} min
              </h2>
              <div className="sx-progress" aria-hidden>
                <span style={{ width: `${goalPercent}%` }} />
              </div>
              <p className="sx-row-sub" style={{ marginTop: 8 }}>
                {goalPercent}% of this week’s target. Demo data.
              </p>
            </section>

            <section className="sx-card sx-section" aria-labelledby="league-title">
              <div className="sx-section-head" style={{ marginBottom: 8 }}>
                <h2 className="sx-h2" id="league-title" style={{ fontSize: 22 }}>
                  League
                </h2>
                <a href={sitePath("/leaderboard")}>View</a>
              </div>
              <div className="sx-list">
                {leagueRows.slice(0, 4).map((row) => (
                  <div className="sx-row" key={row.rank}>
                    <span
                      className="sx-pill"
                      style={
                        row.you
                          ? { background: "var(--butter)", minWidth: 44 }
                          : { minWidth: 44 }
                      }
                    >
                      #{row.rank}
                    </span>
                    <span className="sx-row-title">
                      {row.name}
                      <span className="sx-row-sub">{row.streak}-day streak</span>
                    </span>
                    <span className="sx-num" style={{ marginLeft: "auto" }}>
                      {row.points}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            <section className="sx-card sx-card--lilac sx-section" aria-labelledby="how-title">
              <p className="sx-kicker">HOW POINTS WORK</p>
              <h2 className="sx-h2" id="how-title" style={{ fontSize: 22 }}>
                Quality, not hours
              </h2>
              <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13.5, lineHeight: 1.8 }}>
                {pointWeights.map((row) => (
                  <li key={row.label}>
                    {row.label} <b>{row.weight}</b>
                  </li>
                ))}
              </ul>
            </section>
          </aside>
        </div>
      </main>
    </AppShell>
  );
}
