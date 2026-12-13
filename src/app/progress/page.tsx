"use client";

import { useEffect, useState } from "react";
import { AppShell } from "@/components/app-shell";
import { demoState } from "@/lib/demo-data";
import { sitePath } from "@/lib/site-path";
import { useAuth } from "@/lib/supabase/auth-provider";
import {
  fetchActiveProfile,
  fetchUnitProgress,
  type UnitProgressRow,
} from "@/lib/supabase/sync";
import {
  CircleDot,
  Loader2,
  TrendingDown,
  TrendingUp,
  TriangleAlert,
} from "lucide-react";

type Row = {
  code: string;
  title: string;
  done: number;
  total: number;
  accuracy: number;
};

const sampleUnits: Row[] = [
  { code: "2425301", title: "Manufacturing Engineering", done: 2, total: 5, accuracy: 74 },
  { code: "2425302", title: "Material Science & Engineering", done: 1, total: 5, accuracy: 66 },
  { code: "2425303", title: "Strength of Materials", done: 1, total: 6, accuracy: 58 },
  { code: "2425304", title: "Thermodynamics", done: 0, total: 5, accuracy: 0 },
  { code: "2425305", title: "CAD / Engineering Drawing", done: 0, total: 6, accuracy: 0 },
];

const accuracyRows = [
  { topic: "Stress and strain", accuracy: 78, delta: 9 },
  { topic: "Casting processes", accuracy: 71, delta: 4 },
  { topic: "Rotational motion", accuracy: 42, delta: -6 },
  { topic: "Phase diagrams", accuracy: 55, delta: 1 },
];

export default function ProgressPage() {
  const { configured, ready, user } = useAuth();
  const [rows, setRows] = useState<Row[] | null>(null);
  const [cloud, setCloud] = useState<UnitProgressRow[]>([]);
  const [error, setError] = useState("");
  const [source, setSource] = useState<"cloud" | "demo">("demo");

  useEffect(() => {
    if (!ready) return;
    if (!configured || !user) {
      setRows(sampleUnits);
      setSource("demo");
      return;
    }
    let active = true;
    (async () => {
      try {
        const supabase = (await import("@/lib/supabase/client")).supabaseBrowser();
        const profileRow = await fetchActiveProfile(supabase, user.id);
        const progress = profileRow
          ? await fetchUnitProgress(supabase, user.id, profileRow.id)
          : [];
        if (!active) return;
        setCloud(progress);
        setRows(
          sampleUnits.map((unit) => {
            const mine = progress.filter((row) =>
              row.subject_key.startsWith(unit.code),
            );
            const done = mine.filter((row) => row.percent >= 100).length;
            const accuracies = mine
              .map((row) => row.quiz_accuracy)
              .filter((value): value is number => typeof value === "number");
            return {
              ...unit,
              done,
              accuracy: accuracies.length
                ? Math.round(accuracies.reduce((a, b) => a + b, 0) / accuracies.length)
                : 0,
            };
          }),
        );
        setSource("cloud");
      } catch (err) {
        if (!active) return;
        setError(err instanceof Error ? err.message : "Progress load failed.");
        setRows(sampleUnits);
        setSource("demo");
      }
    })();
    return () => {
      active = false;
    };
  }, [ready, configured, user]);

  const loading = rows === null;
  const units = rows ?? [];
  const totalDone = units.reduce((sum, unit) => sum + unit.done, 0);
  const totalUnits = units.reduce((sum, unit) => sum + unit.total, 0);
  const avgAccuracy = Math.round(
    units.filter((u) => u.accuracy > 0).reduce((sum, u) => sum + u.accuracy, 0) /
      Math.max(1, units.filter((u) => u.accuracy > 0).length),
  );

  return (
    <AppShell demo={source === "demo"}>
      <main className="sx-content">
        <p className="sx-kicker">
          <b>PROGRESS</b> · {source === "cloud" ? "CLOUD SYNCED" : "SAMPLE DATA"}
        </p>
        <h1 className="sx-display">
          Kahan tak <span className="sx-hl">pahunche</span>
        </h1>
        <p className="sx-lede">
          {source === "cloud"
            ? "Yeh numbers aapke Supabase account se aa rahe hain. Har device par same dikhenge."
            : "Sign in karke apna asli progress dekhein. Abhi sample values dikh rahi hain."}
        </p>

        {error && (
          <div className="sx-note sx-note--danger sx-section">
            <TriangleAlert size={17} aria-hidden style={{ flex: "0 0 auto" }} />
            <p>
              <b>Sync issue:</b> {error}
            </p>
          </div>
        )}

        {loading ? (
          <div className="sx-card sx-card--flat" style={{ display: "grid", placeItems: "center", padding: 40 }}>
            <Loader2 className="sx-spin" size={22} aria-hidden />
          </div>
        ) : (
          <>
            <div className="sx-grid sx-grid--4 sx-section">
              <div className="sx-stat" style={{ background: "var(--sage-soft)" }}>
                <b>
                  {totalDone}/{totalUnits}
                </b>
                <small>Units completed</small>
              </div>
              <div className="sx-stat" style={{ background: "var(--butter-soft)" }}>
                <b>{demoState.streakDays}d</b>
                <small>Current streak</small>
              </div>
              <div className="sx-stat" style={{ background: "var(--lilac-soft)" }}>
                <b>{avgAccuracy || "—"}%</b>
                <small>Avg quiz accuracy</small>
              </div>
              <div className="sx-stat" style={{ background: "var(--sky-soft)" }}>
                <b>{cloud.length}</b>
                <small>Tracked units</small>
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
                  <a href={sitePath("/learn/diploma/")}>Open diploma tree</a>
                </div>
                <div className="sx-list">
                  {units.map((unit) => {
                    const percent = Math.round((unit.done / unit.total) * 100);
                    return (
                      <div
                        className="sx-card sx-card--flat"
                        key={unit.code}
                        style={{ marginBottom: 10 }}
                      >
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
                                  background:
                                    row.accuracy < 50 ? "var(--blush)" : undefined,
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
                  <p className="sx-kicker">YOUR TRACKED UNITS</p>
                  <h2 className="sx-h2" style={{ fontSize: 22 }}>
                    {cloud.length ? "Cloud records" : "Revision due"}
                  </h2>
                  {cloud.length ? (
                    <ul className="sx-list" style={{ marginTop: 4 }}>
                      {cloud.slice(0, 6).map((row) => (
                        <li
                          className="sx-row"
                          key={`${row.subject_key}-${row.unit_key}`}
                        >
                          <CircleDot size={15} aria-hidden style={{ color: "var(--sage)" }} />
                          <span className="sx-row-title">
                            {row.unit_key.toUpperCase()}
                            <span className="sx-row-sub">
                              {row.subject_key} · {row.percent}%
                            </span>
                          </span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <ul className="sx-list" style={{ marginTop: 4 }}>
                      {[
                        ["Metal forming", "9 days ago"],
                        ["Phase diagrams", "6 days ago"],
                        ["Casting defects", "4 days ago"],
                      ].map(([title, when]) => (
                        <li key={title} className="sx-row">
                          <CircleDot size={15} aria-hidden style={{ color: "var(--butter)" }} />
                          <span className="sx-row-title">
                            {title}
                            <span className="sx-row-sub">Last reviewed {when}</span>
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>

                <section className="sx-card sx-section">
                  <p className="sx-kicker">WHAT IS NOT TRACKED YET</p>
                  <h2 className="sx-h2" style={{ fontSize: 22 }}>
                    Honest gaps
                  </h2>
                  <ul className="sx-checklist">
                    <li>Assignment marks and certificates</li>
                    <li>Parent/teacher reports</li>
                    <li>Pre-test vs post-test comparison</li>
                    <li>Multi-device merge conflicts</li>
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
