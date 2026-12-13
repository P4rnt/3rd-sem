"use client";

import { useEffect, useState } from "react";
import { AppShell } from "@/components/app-shell";
import { leagueRows, pointWeights } from "@/lib/demo-data";
import { useAuth } from "@/lib/supabase/auth-provider";
import {
  fetchWeeklyLeaderboard,
  weekStart,
  type WeeklyStatRow,
} from "@/lib/supabase/sync";
import { Loader2, Medal, ShieldQuestion, Trophy, TriangleAlert } from "lucide-react";

const scopes = [
  "Weekly study league",
  "Subject league",
  "Streak league",
  "Quiz league",
  "Semester league",
  "Institution league",
];

export default function LeaderboardPage() {
  const { configured, ready, user } = useAuth();
  const [rows, setRows] = useState<WeeklyStatRow[] | null>(null);
  const [error, setError] = useState("");
  const [source, setSource] = useState<"cloud" | "demo">("demo");

  useEffect(() => {
    if (!ready) return;
    if (!configured || !user) {
      setRows([]);
      setSource("demo");
      return;
    }
    let active = true;
    (async () => {
      try {
        const supabase = (await import("@/lib/supabase/client")).supabaseBrowser();
        const live = await fetchWeeklyLeaderboard(supabase, weekStart());
        if (!active) return;
        setRows(live);
        setSource("cloud");
      } catch (err) {
        if (!active) return;
        setError(err instanceof Error ? err.message : "League load failed.");
        setRows([]);
        setSource("demo");
      }
    })();
    return () => {
      active = false;
    };
  }, [ready, configured, user]);

  const loading = rows === null;
  const liveRows = rows ?? [];
  const showDemoRows = source === "demo" && !loading;

  return (
    <AppShell demo={source === "demo"}>
      <main className="sx-content">
        <p className="sx-kicker">
          <b>LEADERBOARD</b> · WEEKLY RESET ·{" "}
          {source === "cloud" ? "LIVE" : "SAMPLE ROWS"}
        </p>
        <h1 className="sx-display">
          League <span className="sx-hl">fair</span> ho, na ki loud
        </h1>
        <p className="sx-lede">
          Score sirf padhne ke ghanton se nahi banta. Accuracy, lessons,
          flashcards aur assignments sab weight rakhte hain — isliye lambi “idle”
          sessions se rank nahi ban sakti.
        </p>

        {error && (
          <div className="sx-note sx-note--danger sx-section">
            <TriangleAlert size={17} aria-hidden style={{ flex: "0 0 auto" }} />
            <p>
              <b>League unavailable:</b> {error}
            </p>
          </div>
        )}

        <div className="sx-chips sx-section">
          {scopes.map((scope, index) => (
            <button
              key={scope}
              className="sx-chip"
              aria-pressed={index === 0 ? "true" : "false"}
              type="button"
            >
              {scope}
            </button>
          ))}
        </div>

        <div className="sx-grid sx-grid--dash">
          <section className="sx-card sx-card--flat" style={{ padding: 0 }}>
            <div className="sx-league-head">
              <div>
                <p className="sx-kicker">
                  SENIOR SECONDARY · SEMESTER III · {weekStart()}
                </p>
                <h2 className="sx-h2" style={{ fontSize: 24 }}>
                  This week
                </h2>
              </div>
              <span
                className={`sx-pill ${source === "cloud" ? "sx-pill--live" : "sx-pill--demo"}`}
              >
                {source === "cloud" ? "Live" : "Demo data"}
              </span>
            </div>

            {loading ? (
              <div style={{ display: "grid", placeItems: "center", padding: 40 }}>
                <Loader2 className="sx-spin" size={22} aria-hidden />
              </div>
            ) : liveRows.length > 0 ? (
              <div style={{ padding: "0 18px 14px" }}>
                <table className="sx-table">
                  <thead>
                    <tr>
                      <th>Rank</th>
                      <th>Student</th>
                      <th>Streak</th>
                      <th style={{ textAlign: "right" }}>Points</th>
                    </tr>
                  </thead>
                  <tbody>
                    {liveRows.map((row) => (
                      <tr key={`${row.rank}-${row.display_name}`}>
                        <td>
                          <span
                            style={{
                              display: "inline-flex",
                              alignItems: "center",
                              gap: 6,
                            }}
                          >
                            {row.rank === 1 ? (
                              <Trophy size={15} aria-hidden />
                            ) : row.rank <= 3 ? (
                              <Medal size={15} aria-hidden />
                            ) : null}
                            #{row.rank}
                          </span>
                        </td>
                        <td>{row.display_name}</td>
                        <td>{row.streak_days}d</td>
                        <td style={{ textAlign: "right" }} className="sx-num">
                          {row.points}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : showDemoRows ? (
              <div style={{ padding: "0 18px 14px" }}>
                <div className="sx-note" style={{ marginBottom: 12 }}>
                  <span>
                    <b>Sample rows.</b> Sign in and complete a session to appear
                    here with real values.
                  </span>
                </div>
                <table className="sx-table">
                  <thead>
                    <tr>
                      <th>Rank</th>
                      <th>Student</th>
                      <th>Streak</th>
                      <th style={{ textAlign: "right" }}>Points</th>
                    </tr>
                  </thead>
                  <tbody>
                    {leagueRows.map((row) => (
                      <tr
                        key={row.rank}
                        style={
                          row.you
                            ? { background: "var(--butter-soft)", fontWeight: 600 }
                            : undefined
                        }
                      >
                        <td>#{row.rank}</td>
                        <td>
                          {row.name}
                          {row.you && (
                            <span className="sx-pill" style={{ marginLeft: 8 }}>
                              You
                            </span>
                          )}
                          <br />
                          <small style={{ color: "var(--muted)" }}>{row.scope}</small>
                        </td>
                        <td>{row.streak}d</td>
                        <td style={{ textAlign: "right" }} className="sx-num">
                          {row.points}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div style={{ padding: 24 }}>
                <div className="sx-empty">
                  <Trophy size={22} aria-hidden />
                  <b>Is hafte koi entry nahi</b>
                  <p>
                    Pehla study session complete karein — weekly league
                    automatically bharega.
                  </p>
                  <a className="sx-btn sx-btn--sm" href="/learn/">
                    Learn se shuru karein
                  </a>
                </div>
              </div>
            )}
          </section>

          <aside>
            <section className="sx-card sx-card--lilac sx-section">
              <p className="sx-kicker">SCORING MODEL</p>
              <h2 className="sx-h2" style={{ fontSize: 22 }}>
                Points formula
              </h2>
              <ul className="sx-points">
                {pointWeights.map((row) => (
                  <li key={row.label}>
                    <span>{row.label}</span>
                    <b>{row.weight}</b>
                  </li>
                ))}
              </ul>
            </section>

            <section className="sx-card sx-section">
              <p className="sx-kicker">INTEGRITY</p>
              <h2 className="sx-h2" style={{ fontSize: 22 }}>
                Anti-cheat rules
              </h2>
              <ul className="sx-checklist">
                <li>Weekly score resets; personal best stays</li>
                <li>Attempt and timing limits per set</li>
                <li>Device/IP checks run privately, never published</li>
                <li>Admin can remove duplicate or idle accounts</li>
                <li>Only display names are visible</li>
              </ul>
            </section>

            <section className="sx-card sx-card--sage">
              <p className="sx-kicker">
                <ShieldQuestion size={11} /> WHY THIS WAY
              </p>
              <p className="sx-hand" style={{ margin: 0 }}>
                “Padhai ko race mat banao — jeet accuracy se aati hai.”
              </p>
            </section>
          </aside>
        </div>
      </main>
    </AppShell>
  );
}
