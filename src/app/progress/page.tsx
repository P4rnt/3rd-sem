import type { Metadata } from "next";
import { AppShell } from "@/components/app-shell";
import { demoState } from "@/lib/demo-data";
import { sitePath } from "@/lib/site-path";
import { TrendingDown, TrendingUp, CircleDot } from "lucide-react";

export const metadata = {
  title: "Progress · 3rd-sem",
  description:
    "Unit completion, quiz accuracy and revision status. Values on this screen are sample data until cloud sync ships.",
};

const units = [
  { code: "2425301", title: "Manufacturing Engineering", done: 2, total: 5, accuracy: 74 },
  { code: "2425302", title: "Material Science & Engineering", done: 1, total: 5, accuracy: 66 },
  { code: "2425303", title: "Strength of Materials", done: 1, total: 6, accuracy: 58 },
  { code: "2425304", title: "Thermodynamics", done: 0, total: 5, accuracy: 0 },
  { code: "2425305", title: "CAD / Engineering Drawing", done: 0, total: 6, accuracy: 0 },
];

const accuracyRows = [
  { topic: "Stress and strain", accuracy: 78, delta: +9 },
  { topic: "Casting processes", accuracy: 71, delta: +4 },
  { topic: "Rotational motion", accuracy: 42, delta: -6 },
  { topic: "Phase diagrams", accuracy: 55, delta: +1 },
];

export default function ProgressPage() {
  const learner = demoState;
  const totalDone = units.reduce((sum, unit) => sum + unit.done, 0);
  const totalUnits = units.reduce((sum, unit) => sum + unit.total, 0);

  return (
    <AppShell demo>
      <main className="sx-content">
        <p className="sx-kicker">
          <b>PROGRESS</b> · SAMPLE DATA · NOT CLOUD-SYNCED
        </p>
        <h1 className="sx-display">
          Kahan tak <span className="sx-hl">pahunche</span>
        </h1>
        <p className="sx-lede">
          Ye page aapke actual browser demo state se bana hai. Supabase sync
          live hone ke baad yahi numbers aapke account se aayenge.
        </p>

        <div className="sx-grid sx-grid--4 sx-section">
          <div className="sx-stat" style={{ background: "var(--sage-soft)" }}>
            <b>
              {totalDone}/{totalUnits}
            </b>
            <small>Units completed</small>
          </div>
          <div className="sx-stat" style={{ background: "var(--butter-soft)" }}>
            <b>{learner.streakDays}d</b>
            <small>Current streak</small>
          </div>
          <div className="sx-stat" style={{ background: "var(--lilac-soft)" }}>
            <b>65%</b>
            <small>Avg quiz accuracy</small>
          </div>
          <div className="sx-stat" style={{ background: "var(--sky-soft)" }}>
            <b>{learner.weeklyMinutes}</b>
            <small>Minutes this week</small>
          </div>
        </div>

        <div className="sx-grid sx-grid--dash">
          <section className="sx-section" aria-labelledby="units-title">
            <div className="sx-section-head">
              <div>
                <p className="sx-kicker">BY COURSE MAP</p>
                <h2 className="sx-h2" id="units-title">
                  Unit completion
                </h2>
              </div>
              <a href={sitePath("/learn/diploma")}>Open diploma tree</a>
            </div>
            <div className="sx-list">
              {units.map((unit) => {
                const percent = Math.round((unit.done / unit.total) * 100);
                return (
                  <div className="sx-card sx-card--flat" key={unit.code} style={{ marginBottom: 10 }}>
                    <div className="sx-progress-row">
                      <span className="sx-pill">{unit.code}</span>
                      <b>{unit.title}</b>
                      <span className="sx-num" style={{ marginLeft: "auto" }}>
                        {unit.done}/{unit.total}
                      </span>
                    </div>
                    <div className="sx-progress" aria-hidden style={{ marginTop: 10 }}>
                      <span style={{ width: `${percent}%` }} />
                    </div>
                    <p className="sx-row-sub" style={{ marginTop: 6 }}>
                      {percent}% mapped · quiz accuracy {unit.accuracy || "—"}%
                    </p>
                  </div>
                );
              })}
            </div>

            <section className="sx-card sx-section" aria-labelledby="acc-title">
              <p className="sx-kicker">LAST 4 ATTEMPTS</p>
              <h2 className="sx-h2" id="acc-title" style={{ fontSize: 22 }}>
                Accuracy by topic
              </h2>
              <table className="sx-table">
                <thead>
                  <tr>
                    <th>Topic</th>
                    <th>Accuracy</th>
                    <th>Trend</th>
                  </tr>
                </thead>
                <tbody>
                  {accuracyRows.map((row) => (
                    <tr key={row.topic}>
                      <td>{row.topic}</td>
                      <td>
                        <div
                          className="sx-progress"
                          style={{ height: 12, minWidth: 120 }}
                          aria-hidden
                        >
                          <span
                            style={{
                              width: `${row.accuracy}%`,
                              background: row.accuracy < 50 ? "var(--blush)" : undefined,
                            }}
                          />
                        </div>
                      </td>
                      <td>
                        <span
                          className="sx-pill"
                          style={{
                            background:
                              row.delta > 0 ? "var(--sage-soft)" : "var(--blush-soft)",
                          }}
                        >
                          {row.delta > 0 ? (
                            <TrendingUp size={11} />
                          ) : (
                            <TrendingDown size={11} />
                          )}{" "}
                          {row.delta > 0 ? "+" : ""}
                          {row.delta}%
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          </section>

          <aside>
            <section className="sx-card sx-card--lilac sx-section">
              <p className="sx-kicker">UP NEXT</p>
              <h2 className="sx-h2" style={{ fontSize: 22 }}>
                Revision due
              </h2>
              <ul className="sx-list" style={{ marginTop: 4 }}>
                {[
                  ["Metal forming", "9 days ago", "var(--butter)"],
                  ["Phase diagrams", "6 days ago", "var(--sky)"],
                  ["Casting defects", "4 days ago", "var(--sage)"],
                ].map(([title, when, color]) => (
                  <li key={title} className="sx-row">
                    <CircleDot size={15} aria-hidden style={{ color }} />
                    <span className="sx-row-title">
                      {title}
                      <span className="sx-row-sub">Last reviewed {when}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="sx-card sx-section">
              <p className="sx-kicker">WHAT IS NOT TRACKED YET</p>
              <h2 className="sx-h2" style={{ fontSize: 22 }}>
                Honest gaps
              </h2>
              <ul className="sx-checklist">
                <li>Cloud sync and multi-device history</li>
                <li>Assignment marks and certificates</li>
                <li>Parent/teacher reports</li>
                <li>Pre-test vs post-test comparison</li>
              </ul>
            </section>
          </aside>
        </div>
      </main>
    </AppShell>
  );
}
