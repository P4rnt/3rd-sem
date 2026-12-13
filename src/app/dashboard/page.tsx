"use client";

import { useEffect, useState } from "react";
import { AppShell } from "@/components/app-shell";
import { Squiggle } from "@/components/track-art";
import { PageHero } from "@/components/page-hero";
import {
  StudentThumbsUp,
  StudentReading,
  StudentCelebrate,
  DoodleNotes,
} from "@/components/illustrations";
import { sitePath } from "@/lib/site-path";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  Flame,
  ListChecks,
  Loader2,
  Play,
  Target,
  TriangleAlert,
} from "lucide-react";
import { demoState, pointWeights } from "@/lib/demo-data";
import { Trophy } from "lucide-react";
import { useAuth } from "@/lib/supabase/auth-provider";
import {
  fetchActiveProfile,
  fetchUnitProgress,
  fetchWeeklyLeaderboard,
  syncWeeklyStats,
  weekStart,
  type UnitProgressRow,
  type WeeklyStatRow,
} from "@/lib/supabase/sync";

type DashboardData = {
  source: "cloud" | "demo";
  displayName: string;
  streakDays: number;
  weeklyMinutes: number;
  weeklyGoalMinutes: number;
  completedUnits: number;
  units: UnitProgressRow[];
  league: WeeklyStatRow[];
  myRank: number | null;
  myPoints: number;
};

export default function DashboardPage() {
  const { configured, ready, user, profile } = useAuth();
  const [data, setData] = useState<DashboardData | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!ready) return;
    if (!configured || !user) {
      setData({
        source: "demo",
        displayName: demoState.name,
        streakDays: demoState.streakDays,
        weeklyMinutes: demoState.weeklyMinutes,
        weeklyGoalMinutes: demoState.weeklyGoalMinutes,
        completedUnits: demoState.completedChapters.length,
        units: [],
        league: [],
        myRank: 3,
        myPoints: 1465,
      });
      return;
    }

    let active = true;
    (async () => {
      try {
        const supabase = (await import("@/lib/supabase/client")).supabaseBrowser();
        const activeProfile = await fetchActiveProfile(supabase, user.id);
        const units = activeProfile
          ? await fetchUnitProgress(supabase, user.id, activeProfile.id)
          : [];
        const completed = units.filter((unit) => unit.percent >= 100).length;
        await syncWeeklyStats(supabase, user.id, 0, completed);
        const league = await fetchWeeklyLeaderboard(supabase, weekStart());
        if (!active) return;

        const mine = league.find(
          (row) => row.display_name === (profile?.displayName ?? ""),
        );
        const totalMinutes = league.reduce((sum, row) => sum + row.minutes, 0);

        setData({
          source: "cloud",
          displayName: profile?.displayName ?? "Learner",
          streakDays: 0,
          weeklyMinutes: mine?.minutes ?? 0,
          weeklyGoalMinutes: (activeProfile?.daily_goal_minutes ?? 45) * 7,
          completedUnits: completed,
          units,
          league,
          myRank: mine?.rank ?? null,
          myPoints: mine?.points ?? 0,
        });
      } catch (err) {
        if (!active) return;
        setError(err instanceof Error ? err.message : "Sync failed.");
        setData({
          source: "demo",
          displayName: profile?.displayName ?? demoState.name,
          streakDays: demoState.streakDays,
          weeklyMinutes: demoState.weeklyMinutes,
          weeklyGoalMinutes: demoState.weeklyGoalMinutes,
          completedUnits: demoState.completedChapters.length,
          units: [],
          league: [],
          myRank: null,
          myPoints: 0,
        });
      }
    })();

    return () => {
      active = false;
    };
  }, [ready, configured, user, profile]);

  const loading = !data;
  const learner = data ?? {
    source: "demo" as const,
    displayName: "Learner",
    streakDays: 0,
    weeklyMinutes: 0,
    weeklyGoalMinutes: 300,
    completedUnits: 0,
    units: [],
    league: [],
    myRank: null,
    myPoints: 0,
  };
  const goalPercent = Math.min(
    100,
    Math.round((learner.weeklyMinutes / Math.max(1, learner.weeklyGoalMinutes)) * 100),
  );
  const firstName = learner.displayName.split(" ")[0];

  return (
    <AppShell demo={learner.source === "demo"}>
      <main className="sx-content">
        <PageHero
          kicker={
            <>
              <b>{learner.source === "cloud" ? "CLOUD SYNCED" : "DEMO MODE"}</b>{" "}
              · SBTE BIHAR · SEM III
            </>
          }
          title={`Namaste, ${firstName}`}
          highlight=""
          lede={
            learner.source === "cloud"
              ? "Aapka progress cloud me save ho raha hai. Aaj ek unit kholte hain."
              : "Aaj ka target: 3 lessons aur 1 quiz. Sign in karke progress save karein."
          }
          art={<StudentThumbsUp title="Student giving a thumbs up" />}
          tint="butter"
          meta={
            <>
              <span className="sx-pill sx-pill--live">
                {learner.streakDays}-day streak
              </span>
              <span className="sx-pill">Week {weekStart()}</span>
            </>
          }
          action={
            <a className="sx-btn sx-btn--primary" href={sitePath("/learn/")}>
              Continue learning <ArrowRight size={16} />
            </a>
          }
        />

        {error && (
          <div className="sx-note sx-note--danger sx-section">
            <TriangleAlert size={17} aria-hidden style={{ flex: "0 0 auto" }} />
            <p>
              <b>Sync issue:</b> {error} — screen falls back to demo values.
            </p>
          </div>
        )}

        {loading ? (
          <div className="sx-card sx-card--flat" style={{ display: "grid", placeItems: "center", padding: 40 }}>
            <Loader2 className="sx-spin" size={22} aria-hidden />
            <p className="sx-row-sub" style={{ marginTop: 10 }}>
              Progress load ho raha hai…
            </p>
          </div>
        ) : (
          <>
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
                  {learner.myRank ?? "—"}
                  <span style={{ fontSize: 15, letterSpacing: 0 }}>
                    {learner.league.length ? ` / ${learner.league.length}` : ""}
                  </span>
                </b>
                <small>League position</small>
              </div>
              <div className="sx-stat" style={{ background: "var(--sky-soft)" }}>
                <b>{learner.completedUnits}</b>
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
                    <a href={sitePath("/learn/")}>All tracks</a>
                  </div>

                  {learner.units.length > 0 ? (
                    <div className="sx-list">
                      {learner.units.slice(0, 5).map((unit) => (
                        <a
                          key={`${unit.subject_key}/${unit.unit_key}`}
                          className="sx-card sx-card--flat sx-continue"
                          href={sitePath(
                            `/learn/diploma/bihar/sbte/mechanical/semester-3/${unit.subject_key}`,
                          )}
                        >
                          <span className="sx-continue-icon">
                            <Play size={18} aria-hidden />
                          </span>
                          <span className="sx-row-title">
                            {unit.unit_key.toUpperCase()}
                            <span className="sx-row-sub">{unit.subject_key}</span>
                          </span>
                          <span className="sx-continue-progress">
                            <span className="sx-progress">
                              <span style={{ width: `${unit.percent}%` }} />
                            </span>
                            <small>{unit.percent}%</small>
                          </span>
                        </a>
                      ))}
                    </div>
                  ) : (
                    <div className="sx-empty">
                      <StudentReading className="sx-empty-art" />
                      <b>Abhi koi unit shuru nahi hua</b>
                      <p>
                        Learn tree se ek unit kholein — progress yahan aur aapke
                        account dono jagah save hogi.
                      </p>
                      <a className="sx-btn sx-btn--sm" href={sitePath("/learn/")}>
                        Apna track chunein
                      </a>
                    </div>
                  )}
                </section>

                <section className="sx-section" aria-labelledby="plan-title">
                  <div className="sx-section-head">
                    <div>
                      <p className="sx-kicker">TODAY</p>
                      <h2 className="sx-h2" id="plan-title">
                        Today’s plan
                      </h2>
                    </div>
                    <a href={sitePath("/planner/")}>Open planner</a>
                  </div>
                  <div className="sx-plan-grid">
                    <a
                      className="sx-plan-card sx-plan-card--butter"
                      href={sitePath(
                        "/learn/diploma/bihar/sbte/mechanical/semester-3/2425303-strength/u2",
                      )}
                    >
                      <span className="sx-plan-num">01</span>
                      <span className="sx-plan-art">
                        <StudentReading />
                      </span>
                      <span className="sx-pill sx-pill--live">
                        <BookOpen size={11} /> Lesson
                      </span>
                      <b className="sx-plan-title">Simple stress and strain</b>
                      <span className="sx-row-sub">
                        Strength of Materials · Unit 2
                      </span>
                      <span className="sx-plan-go">
                        Start 20 min <ArrowRight size={14} />
                      </span>
                    </a>

                    <a
                      className="sx-plan-card sx-plan-card--lilac"
                      href={sitePath("/practice/")}
                    >
                      <span className="sx-plan-num">02</span>
                      <span className="sx-plan-art">
                        <DoodleNotes />
                      </span>
                      <span className="sx-pill sx-pill--demo">
                        <ListChecks size={11} /> Quiz
                      </span>
                      <b className="sx-plan-title">Material science recall</b>
                      <span className="sx-row-sub">10 questions · 12 min</span>
                      <span className="sx-plan-go">
                        Attempt <ArrowRight size={14} />
                      </span>
                    </a>

                    <a
                      className="sx-plan-card sx-plan-card--sage"
                      href={sitePath("/practice/")}
                    >
                      <span className="sx-plan-num">03</span>
                      <span className="sx-plan-art">
                        <StudentCelebrate />
                      </span>
                      <span className="sx-pill sx-pill--soon">
                        <Target size={11} /> Cards
                      </span>
                      <b className="sx-plan-title">20 flashcards due</b>
                      <span className="sx-row-sub">Spaced repetition · today</span>
                      <span className="sx-plan-go">
                        Revise <ArrowRight size={14} />
                      </span>
                    </a>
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
                    <a href={sitePath("/progress/")}>Full report</a>
                  </div>
                  <div className="sx-note sx-note--danger">
                    <TriangleAlert size={18} aria-hidden style={{ flex: "0 0 auto" }} />
                    <p>
                      <b>Rotational motion</b> accuracy 42% across 2 attempts.{" "}
                      <a href={sitePath("/practice/")}>Practice 10 questions →</a>
                    </p>
                  </div>
                  <div className="sx-note sx-note--lilac" style={{ marginTop: 10 }}>
                    <CalendarDays size={18} aria-hidden style={{ flex: "0 0 auto" }} />
                    <p>
                      <b>Revision due:</b> Metal forming processes (last reviewed 9
                      days ago). <a href={sitePath("/planner/")}>Add to Friday →</a>
                    </p>
                  </div>
                </section>
              </div>

              <aside>
                <section
                  className="sx-card sx-card--butter sx-section"
                  aria-labelledby="goal-title"
                >
                  <p className="sx-kicker">WEEKLY GOAL</p>
                  <h2 className="sx-h2" id="goal-title" style={{ fontSize: 24 }}>
                    {learner.weeklyMinutes} / {learner.weeklyGoalMinutes} min
                  </h2>
                  <div className="sx-progress" aria-hidden>
                    <span style={{ width: `${goalPercent}%` }} />
                  </div>
                  <p className="sx-row-sub" style={{ marginTop: 8 }}>
                    {goalPercent}% of this week’s target.{" "}
                    {learner.source === "cloud" ? "Live from your account." : "Demo data."}
                  </p>
                </section>

                <section className="sx-card sx-section" aria-labelledby="league-title">
                  <div className="sx-section-head" style={{ marginBottom: 8 }}>
                    <h2 className="sx-h2" id="league-title" style={{ fontSize: 22 }}>
                      League
                    </h2>
                    <a href={sitePath("/leaderboard/")}>View</a>
                  </div>
                  {learner.league.length > 0 ? (
                    <div className="sx-list">
                      {learner.league.slice(0, 5).map((row) => (
                        <div className="sx-row" key={`${row.rank}-${row.display_name}`}>
                          <span className="sx-pill" style={{ minWidth: 44 }}>
                            #{row.rank}
                          </span>
                          <span className="sx-row-title">
                            {row.display_name}
                            <span className="sx-row-sub">{row.streak_days}-day streak</span>
                          </span>
                          <span className="sx-num" style={{ marginLeft: "auto" }}>
                            {row.points}
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="sx-empty">
                      <StudentCelebrate className="sx-empty-art" />
                      <b>League khaali hai</b>
                      <p>
                        Pehla study session complete karein — aap top par honge.
                      </p>
                    </div>
                  )}
                </section>

                <section
                  className="sx-card sx-card--lilac sx-section"
                  aria-labelledby="how-title"
                >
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
          </>
        )}
      </main>
    </AppShell>
  );
}
