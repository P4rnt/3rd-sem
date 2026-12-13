import type { Metadata } from "next";
import { AppShell } from "@/components/app-shell";
import { leagueRows, pointWeights } from "@/lib/demo-data";
import { Trophy, Medal, ShieldQuestion } from "lucide-react";

export const metadata: Metadata = {
  title: "Leaderboard · 3rd-sem",
  description:
    "Weekly study leagues scored on quiz accuracy, completed lessons, flashcard mastery and focused minutes. Sample rows only in this preview.",
};

const scopes = [
  "Weekly study league",
  "Subject league",
  "Streak league",
  "Quiz league",
  "Semester league",
  "Institution league",
];

export default function LeaderboardPage() {
  return (
    <AppShell demo>
      <main className="sx-content">
        <p className="sx-kicker">
          <b>LEADERBOARD</b> · WEEKLY RESET · SAMPLE ROWS
        </p>
        <h1 className="sx-display">
          League <span className="sx-hl">fair</span> ho, na ki loud
        </h1>
        <p className="sx-lede">
          Score sirf padhne ke ghanton se nahi banta. Accuracy, lessons,
          flashcards aur assignments sab weight rakhte hain — isliye lambi
          “idle” sessions se rank nahi ban sakti.
        </p>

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
                <p className="sx-kicker">SBTE MECHANICAL · SEMESTER III</p>
                <h2 className="sx-h2" style={{ fontSize: 24 }}>
                  This week
                </h2>
              </div>
              <span className="sx-pill sx-pill--demo">Demo data</span>
            </div>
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
                  {leagueRows.map((row) => (
                    <tr
                      key={row.rank}
                      style={
                        row.you
                          ? { background: "var(--butter-soft)", fontWeight: 600 }
                          : undefined
                      }
                    >
                      <td>
                        <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                          {row.rank === 1 ? (
                            <Trophy size={15} aria-hidden />
                          ) : row.rank <= 3 ? (
                            <Medal size={15} aria-hidden />
                          ) : null}
                          #{row.rank}
                        </span>
                      </td>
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
