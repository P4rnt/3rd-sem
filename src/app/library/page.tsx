import type { Metadata } from "next";
import { AppShell } from "@/components/app-shell";
import { courses } from "@/lib/syllabus";
import { sitePath } from "@/lib/site-path";
import { learningReferences } from "@/lib/references";
import { Download, ExternalLink, FileText, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Library · 3rd-sem",
  description:
    "Link-only source library mapped to live course maps. Rights are checked item by item before any material is reused.",
};

const kindIcon = {
  video: "Video",
  notes: "Notes",
  book: "Book",
  reference: "Reference",
} as const;

export default function LibraryPage() {
  const liveCourses = courses;
  return (
    <AppShell demo>
      <main className="sx-content">
        <p className="sx-kicker">
          <b>LIBRARY</b> · LINK-ONLY · RIGHTS CHECK REQUIRED
        </p>
        <h1 className="sx-display">
          Sources, <span className="sx-hl">saaf label</span> ke saath
        </h1>
        <p className="sx-lede">
          Sirf wahi material jo legally link kar sakte hain. Har entry par
          provider, type aur rights status likha hai. Free to view ka matlab
          reuse ki permission nahi hoti.
        </p>

        <div className="sx-note sx-section">
          <ShieldCheck size={18} aria-hidden style={{ flex: "0 0 auto" }} />
          <p>
            <b>No hosted book PDFs.</b> Open-access and CC material can be
            hosted later; licensed books stay as official links. Nothing is
            marked “approved for lessons” until a human reviewer records the
            license and required credit.
          </p>
        </div>

        <section className="sx-section" aria-labelledby="maps-title">
          <div className="sx-section-head">
            <div>
              <p className="sx-kicker">LIVE · 9 COURSE MAPS</p>
              <h2 className="sx-h2" id="maps-title">
                Course maps
              </h2>
            </div>
          </div>
          <div className="sx-grid sx-grid--3">
            {liveCourses.map((course) => (
              <a
                key={course.id}
                className="sx-card sx-card--flat sx-lib-card"
                href={sitePath(
                  `/learn/diploma/bihar/sbte/mechanical/semester-3/${course.code}-${course.id}`,
                )}
              >
                <span className="sx-pill">{course.code}</span>
                <h3 className="sx-h3">{course.title}</h3>
                <p className="sx-row-sub">
                  {course.units.length} units · {course.assessment}
                </p>
              </a>
            ))}
          </div>
        </section>

        <section className="sx-section" aria-labelledby="refs-title">
          <div className="sx-section-head">
            <div>
              <p className="sx-kicker">PUBLIC DISCOVERY LINKS</p>
              <h2 className="sx-h2" id="refs-title">
                Reference directory
              </h2>
            </div>
          </div>
          <div className="sx-card sx-card--flat" style={{ padding: 0, overflow: "hidden" }}>
            <div style={{ overflowX: "auto" }}>
              <table className="sx-table">
                <thead>
                  <tr>
                    <th>Source</th>
                    <th>Provider</th>
                    <th>Type</th>
                    <th>Rights status</th>
                    <th>Open</th>
                  </tr>
                </thead>
                <tbody>
                  {learningReferences.slice(0, 14).map((ref) => (
                    <tr key={ref.url}>
                      <td>
                        <b>{ref.title}</b>
                        <br />
                        <small style={{ color: "var(--muted)" }}>
                          {ref.note}
                        </small>
                      </td>
                      <td>{ref.organization}</td>
                      <td>
                        <span className="sx-pill">
                          {kindIcon[
                            (ref.kind in kindIcon
                              ? ref.kind
                              : "reference") as keyof typeof kindIcon
                          ] ?? ref.kind}
                        </span>
                      </td>
                      <td>
                        <span
                          className={`sx-pill ${ref.status === "link-only" ? "" : "sx-pill--demo"}`}
                        >
                          {ref.status === "link-only"
                            ? "Link only"
                            : "Rights review"}
                        </span>
                      </td>
                      <td>
                        <a
                          className="sx-btn sx-btn--sm sx-btn--ghost"
                          href={ref.url}
                          target="_blank"
                          rel="noreferrer"
                        >
                          <ExternalLink size={13} /> Visit
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className="sx-row-sub" style={{ marginTop: 10 }}>
            Showing {Math.min(14, learningReferences.length)} of{" "}
            {learningReferences.length} entries.{" "}
            <a href={sitePath("/about/sources-and-review")}>
              Full sources &amp; review register
            </a>
          </p>
        </section>

        <section className="sx-card sx-card--sky sx-section">
          <p className="sx-kicker">PLANNED · NOT BUILT</p>
          <h2 className="sx-h2">Books and downloads</h2>
          <div className="sx-grid sx-grid--3" style={{ marginTop: 12 }}>
            {[
              {
                icon: FileText,
                title: "Open-access textbooks",
                sub: "Hosted only where the licence allows redistribution.",
              },
              {
                icon: Download,
                title: "Offline packs",
                sub: "Chapter PDFs and audio for low-bandwidth study.",
              },
              {
                icon: ShieldCheck,
                title: "Private uploads",
                sub: "Student PDFs stay in their own space, never published.",
              },
            ].map((item) => (
              <div key={item.title} className="sx-empty" style={{ background: "var(--paper)" }}>
                <item.icon size={20} aria-hidden />
                <b>{item.title}</b>
                <p>{item.sub}</p>
                <span className="sx-pill sx-pill--planned">Planned</span>
              </div>
            ))}
          </div>
        </section>
      </main>
    </AppShell>
  );
}
