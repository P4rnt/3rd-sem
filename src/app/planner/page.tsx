import type { Metadata } from "next";
import { AppShell } from "@/components/app-shell";
import { PageHero } from "@/components/page-hero";
import { StudentBoard } from "@/components/illustrations";
import { demoState } from "@/lib/demo-data";
import { CalendarDays, CircleAlert, Clock, Target } from "lucide-react";

export const metadata = {
  title: "Planner · 3rd-sem",
  description:
    "Daily plan, weekly goal and revision scheduling. The scheduling engine is planned; this screen shows the intended shape with demo values.",
};

const week = [
  { day: "Mon", minutes: 45, done: true, focus: "Stress and strain" },
  { day: "Tue", minutes: 30, done: true, focus: "Casting processes" },
  { day: "Wed", minutes: 40, done: true, focus: "Quiz + flashcards" },
  { day: "Thu", minutes: 0, done: false, focus: "Metal forming revision", today: true },
  { day: "Fri", minutes: 0, done: false, focus: "Material science recall" },
  { day: "Sat", minutes: 0, done: false, focus: "Practice set" },
  { day: "Sun", minutes: 0, done: false, focus: "Rest / light revision" },
];

const maxMinutes = Math.max(...week.map((day) => day.minutes), 45);

export default function PlannerPage() {
  const learner = demoState;
  const planned = week.reduce((sum, day) => sum + day.minutes, 0);

  return (
    <AppShell demo>
      <main className="sx-content">
        <PageHero
          kicker=<><b>PLANNER</b> · BETA · MANUAL IN THIS BUILD</>
          title="Hafte ka"
          highlight="plan"
          lede="Abhi plan aap khud set karte hain. Auto-planning engine pilot phase mein aayega."
          art={<StudentBoard />}
          tint="butter"
        />
<div className="sx-grid sx-grid--3 sx-section">
          <div className="sx-stat" style={{ background: "var(--butter-soft)" }}>
            <b>{planned}</b>
            <small>
              <Clock size={11} style={{ display: "inline", verticalAlign: "-1px" }} />{" "}
              Minutes planned
            </small>
          </div>
          <div className="sx-stat" style={{ background: "var(--lilac-soft)" }}>
            <b>{learner.weeklyGoalMinutes}</b>
            <small>
              <Target size={11} style={{ display: "inline", verticalAlign: "-1px" }} />{" "}
              Weekly goal
            </small>
          </div>
          <div className="sx-stat" style={{ background: "var(--sage-soft)" }}>
            <b>42</b>
            <small>Days to exam (sample)</small>
          </div>
        </div>

        <div className="sx-grid sx-grid--dash">
          <section className="sx-card sx-section" aria-labelledby="week-title">
            <div className="sx-section-head" style={{ marginBottom: 10 }}>
              <div>
                <p className="sx-kicker">THIS WEEK</p>
                <h2 className="sx-h2" id="week-title" style={{ fontSize: 24 }}>
                  Study load
                </h2>
              </div>
              <span className="sx-pill sx-pill--demo">Demo</span>
            </div>
            <div className="sx-bar-chart" role="img" aria-label="Minutes studied per day this week">
              {week.map((day) => (
                <div className="sx-bar-col" key={day.day}>
                  <div className="sx-bar-track">
                    <div
                      className={`sx-bar ${day.today ? "is-today" : ""}`}
                      style={{
                        height: `${Math.max(6, (day.minutes / maxMinutes) * 100)}%`,
                        background: day.done
                          ? "var(--sage)"
                          : day.today
                            ? "var(--butter)"
                            : "var(--paper-3)",
                      }}
                      title={`${day.minutes} min`}
                    />
                  </div>
                  <span className="sx-bar-label">{day.day}</span>
                </div>
              ))}
            </div>
            <div className="sx-list" style={{ marginTop: 18 }}>
              {week.map((day) => (
                <div className="sx-row" key={day.day}>
                  <span className="sx-pill" style={{ minWidth: 56, justifyContent: "center" }}>
                    {day.day}
                  </span>
                  <span className="sx-row-title">
                    {day.focus}
                    <span className="sx-row-sub">
                      {day.minutes > 0 ? `${day.minutes} min planned` : "Not planned yet"}
                    </span>
                  </span>
                  <span
                    className={`sx-pill ${day.done ? "sx-pill--live" : day.today ? "sx-pill--demo" : "sx-pill--planned"}`}
                    style={{ marginLeft: "auto" }}
                  >
                    {day.done ? "Done" : day.today ? "Today" : "Open"}
                  </span>
                </div>
              ))}
            </div>
          </section>

          <aside>
            <section className="sx-card sx-card--butter sx-section">
              <p className="sx-kicker">
                <CalendarDays size={11} /> EXAM
              </p>
              <h2 className="sx-h2" style={{ fontSize: 22 }}>
                Target date
              </h2>
              <p className="sx-lede" style={{ fontSize: 14 }}>
                Exam date set karein to planner syllabus completion ka forecast
                dikha sakta hai. Yeh automatic forecast abhi planned hai.
              </p>
              <label className="sx-field">
                <span>Exam date</span>
                <input type="date" defaultValue="2027-01-24" />
              </label>
              <span className="sx-pill sx-pill--planned">Auto-forecast planned</span>
            </section>

            <section className="sx-card sx-section">
              <p className="sx-kicker">
                <CircleAlert size={11} /> GAPS
              </p>
              <h2 className="sx-h2" style={{ fontSize: 22 }}>
                Abhi kya nahi hai
              </h2>
              <ul className="sx-checklist">
                <li>Push reminders</li>
                <li>Calendar import/export</li>
                <li>Auto-generated daily plan</li>
                <li>Exam-countdown based rebalancing</li>
              </ul>
            </section>
          </aside>
        </div>
      </main>
    </AppShell>
  );
}
