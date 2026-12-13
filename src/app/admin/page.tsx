import type { Metadata } from "next";
import { AppShell } from "@/components/app-shell";
import { sitePath } from "@/lib/site-path";
import { courses } from "@/lib/syllabus";
import { countChapters } from "@/lib/curriculum";
import { tracks } from "@/lib/curriculum-data";
import {
  BookOpenCheck,
  CircleAlert,
  Database,
  FileQuestion,
  ListChecks,
  Shield,
  Users,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Admin CMS · 3rd-sem",
  description:
    "Content operations console for the curriculum taxonomy, resources and question banks. Read-only in this static build; writes need the Supabase project.",
  robots: { index: false, follow: false },
};

const sections = [
  { label: "Users & roles", icon: Users, state: "Planned" },
  { label: "States & boards", icon: Database, state: "Structure ready" },
  { label: "Courses & units", icon: BookOpenCheck, state: "Structure ready" },
  { label: "Resources", icon: BookOpenCheck, state: "Planned" },
  { label: "Question bank", icon: FileQuestion, state: "Planned" },
  { label: "Quizzes & tests", icon: ListChecks, state: "Planned" },
  { label: "Moderation", icon: Shield, state: "Planned" },
];

export default function AdminPage() {
  const liveUnits = tracks.reduce(
    (sum, track) => sum + countChapters(track.root).live,
    0,
  );

  return (
    <AppShell demo>
      <main className="sx-content">
        <p className="sx-kicker">
          <b>ADMIN</b> · READ-ONLY BUILD · AUTH REQUIRED FOR WRITES
        </p>
        <h1 className="sx-display">
          Content <span className="sx-hl">operations</span>
        </h1>
        <p className="sx-lede">
          Yeh console structure dikhata hai, par koi write action enabled nahi
          hai. Static export mein mutations Supabase Auth + RLS ke bina safe nahi
          hote, isliye forms read-only hain.
        </p>

        <div className="sx-note sx-note--danger sx-section">
          <CircleAlert size={18} aria-hidden style={{ flex: "0 0 auto" }} />
          <p>
            <b>No write access.</b> Publishing a unit, uploading a resource or
            approving a question needs a signed-in staff role. Nothing here can
            change live content.
          </p>
        </div>

        <div className="sx-grid sx-grid--4 sx-section">
          <div className="sx-stat" style={{ background: "var(--butter-soft)" }}>
            <b>{courses.length}</b>
            <small>Course maps</small>
          </div>
          <div className="sx-stat" style={{ background: "var(--sage-soft)" }}>
            <b>{liveUnits}</b>
            <small>Live units</small>
          </div>
          <div className="sx-stat" style={{ background: "var(--lilac-soft)" }}>
            <b>0</b>
            <small>Published questions</small>
          </div>
          <div className="sx-stat" style={{ background: "var(--sky-soft)" }}>
            <b>0</b>
            <small>Approved resources</small>
          </div>
        </div>

        <div className="sx-grid sx-grid--dash">
          <section className="sx-card sx-section" aria-labelledby="cms-title">
            <p className="sx-kicker">CMS SECTIONS</p>
            <h2 className="sx-h2" id="cms-title">
              Build order
            </h2>
            <div className="sx-list">
              {sections.map((section) => (
                <div className="sx-row" key={section.label}>
                  <span className="sx-admin-icon">
                    <section.icon size={16} aria-hidden />
                  </span>
                  <span className="sx-row-title">{section.label}</span>
                  <span
                    className={`sx-pill ${section.state === "Structure ready" ? "sx-pill--live" : "sx-pill--planned"}`}
                    style={{ marginLeft: "auto" }}
                  >
                    {section.state}
                  </span>
                </div>
              ))}
            </div>
          </section>

          <aside>
            <section className="sx-card sx-card--sky sx-section">
              <p className="sx-kicker">PUBLISHING GATE</p>
              <h2 className="sx-h2" style={{ fontSize: 22 }}>
                Every unit must pass
              </h2>
              <ul className="sx-checklist">
                <li>Source recorded with access date</li>
                <li>Licence or written permission on file</li>
                <li>Subject-expert sign-off</li>
                <li>Answer keys verified by a second person</li>
                <li>Accessibility: transcript and captions</li>
              </ul>
            </section>

            <section className="sx-card sx-section">
              <p className="sx-kicker">DATABASE</p>
              <h2 className="sx-h2" style={{ fontSize: 22 }}>
                Migration ready
              </h2>
              <p className="sx-lede" style={{ fontSize: 14 }}>
                <code>supabase/migrations/</code> mein schema aur RLS policies
                likhi hui hain. Live project par apply karna baaki hai.
              </p>
              <div className="sx-list">
                {[
                  ["profiles", "RLS: self read/write"],
                  ["learning_spaces", "RLS: owner only"],
                  ["source_documents", "RLS: owner only"],
                  ["learning_progress", "RLS: owner only"],
                ].map(([table, policy]) => (
                  <div className="sx-row" key={table}>
                    <span className="sx-row-title">
                      {table}
                      <span className="sx-row-sub">{policy}</span>
                    </span>
                  </div>
                ))}
              </div>
              <a
                className="sx-btn sx-btn--sm"
                href={sitePath("/about/sources-and-review")}
                style={{ marginTop: 12 }}
              >
                Review register
              </a>
            </section>
          </aside>
        </div>
      </main>
    </AppShell>
  );
}
