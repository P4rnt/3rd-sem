"use client";

import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  BookOpen,
  ChevronRight,
  FileSearch,
  Library,
  Search,
  ShieldCheck,
} from "lucide-react";
import { PublicFooter, PublicHeader } from "@/components/public-shell";
import { pilotCatalogPath, sitePath } from "@/lib/site-path";

const cohorts = Array.from({ length: 7 }, (_, index) => {
  const year = 2020 + index;
  return { year, label: `${year}–${String(year + 3).slice(-2)}` };
});

const branchSuggestions = [
  "Agricultural Engineering",
  "Architectural Assistantship",
  "Automobile Engineering",
  "Ceramics Engineering",
  "Chemical Engineering",
  "Civil Engineering",
  "Computer Science & Engineering",
  "Costume Design & Garment Technology",
  "Electrical Engineering",
  "Electronics & Communication Engineering",
  "Electronics Engineering",
  "Fire Technology & Safety",
  "Instrumentation & Control Engineering",
  "Library & Information Science",
  "Mechanical Engineering",
  "Modern Office Practice",
  "Printing Technology",
  "Textile Engineering",
];

const syllabusSessions = [
  {
    session: "2020–21",
    scope: "Legacy session index",
    detail:
      "The official archive lists semesters I–VI for this syllabus session. Its Semester III index lists branch-specific entries. Admission-batch equivalence still needs checking.",
    href: "https://sbte.bih.nic.in/syllabus.htm",
    hrefLabel: "Open SBTE legacy syllabus index",
    type: "legacy",
  },
  {
    session: "2022–23",
    scope: "Partial legacy index",
    detail:
      "The official syllabus index lists Semester III and IV for this session. It is a document-session label, not proof that every 2022–25 batch follows the same edition.",
    href: "https://sbte.bih.nic.in/syllabus.htm",
    hrefLabel: "Open SBTE legacy syllabus index",
    type: "partial",
  },
  {
    session: "2023–24",
    scope: "Partial legacy index",
    detail:
      "The official syllabus index lists Semester I for this session. We have not inferred later-semester or admission-batch mappings from it.",
    href: "https://sbte.bih.nic.in/syllabus.htm",
    hrefLabel: "Open SBTE legacy syllabus index",
    type: "partial",
  },
  {
    session: "2024–25",
    scope: "Current curriculum portal",
    detail:
      "SBTE’s curriculum portal links newer branch- and semester-level syllabus PDFs. We are keeping these document sessions distinct from admission-year batches until the Board’s mapping is verified.",
    href: "https://sbte.bihar.gov.in/curriculum",
    hrefLabel: "Open SBTE curriculum portal",
    type: "current",
  },
];

export default function DiplomaHubClient() {
  const [cohortYear, setCohortYear] = useState(2025);
  const [branch, setBranch] = useState("");
  const [semester, setSemester] = useState("3");
  const [showMatch, setShowMatch] = useState(false);
  const [sessionQuery, setSessionQuery] = useState("");
  const selectedCohort = cohorts.find(({ year }) => year === cohortYear)!;
  const filteredSessions = useMemo(() => {
    const normalized = sessionQuery.trim().toLowerCase();
    if (!normalized) return syllabusSessions;
    return syllabusSessions.filter((entry) =>
      `${entry.session} ${entry.scope} ${entry.detail}`
        .toLowerCase()
        .includes(normalized),
    );
  }, [sessionQuery]);

  return (
    <div className="public-page diploma-hub">
      <a className="skip-link" href="#diploma-main">
        Skip to content
      </a>
      <PublicHeader />
      <main className="diploma-main" id="diploma-main">
        <nav className="public-breadcrumbs" aria-label="Breadcrumb">
          <a href={sitePath("/")}>Home</a>
          <ChevronRight size={14} aria-hidden="true" />
          <a href={`${sitePath("/")}#learning-paths`}>Learning paths</a>
          <ChevronRight size={14} aria-hidden="true" />
          <span>Diploma · Bihar SBTE</span>
        </nav>

        <section className="diploma-hero">
          <div className="diploma-hero-copy">
            <p className="public-eyebrow">
              DIPLOMA · BIHAR SBTE · SOURCE-FIRST
            </p>
            <h1>
              Find the syllabus that matches <em>your batch.</em>
            </h1>
            <p className="public-lede">
              Select an admission batch, branch and semester. We keep SBTE’s
              document sessions separate from batch years, and link back to the
              Board so you can verify the exact syllabus.
            </p>
            <div className="diploma-hero-note">
              <ShieldCheck size={18} />
              <span>
                Coverage is still being checked. A batch label alone does not
                confirm which syllabus revision applies.
              </span>
            </div>
          </div>
          <div className="diploma-hero-art" aria-hidden="true">
            <Library size={66} strokeWidth={1.1} />
            <span>
              SBTE
              <br />
              SYLLABUS
              <br />
              INDEX
            </span>
          </div>
        </section>

        <section
          className="diploma-browser"
          aria-labelledby="diploma-browser-title"
        >
          <div className="diploma-browser-heading">
            <div>
              <p className="public-eyebrow">START WITH YOUR DETAILS</p>
              <h2 id="diploma-browser-title">Choose a diploma batch</h2>
            </div>
            <span className="diploma-range-tag">
              Admission batches · 2020–29
            </span>
          </div>
          <div className="diploma-cohort-list" aria-label="Admission batch">
            {cohorts.map((cohort) => (
              <button
                className={`diploma-cohort ${cohortYear === cohort.year ? "is-selected" : ""}`}
                type="button"
                key={cohort.year}
                aria-pressed={cohortYear === cohort.year}
                onClick={() => {
                  setCohortYear(cohort.year);
                  setShowMatch(false);
                }}
              >
                <span>{cohort.label}</span>
                <small>{cohort.year} admission</small>
              </button>
            ))}
          </div>
          <div className="diploma-filter-row">
            <label className="diploma-filter-field diploma-branch-field">
              <span>Branch / programme</span>
              <span className="diploma-input-wrap">
                <Search size={16} aria-hidden="true" />
                <input
                  list="sbte-branch-suggestions"
                  value={branch}
                  onChange={(event) => {
                    setBranch(event.target.value);
                    setShowMatch(false);
                  }}
                  placeholder="Type a branch name"
                  aria-label="Branch or programme"
                />
              </span>
              <datalist id="sbte-branch-suggestions">
                {branchSuggestions.map((suggestion) => (
                  <option value={suggestion} key={suggestion} />
                ))}
              </datalist>
              <small className="diploma-field-hint">
                Suggestions are examples; you can type any SBTE branch name.
              </small>
            </label>
            <label className="diploma-filter-field">
              <span>Semester</span>
              <select
                value={semester}
                onChange={(event) => {
                  setSemester(event.target.value);
                  setShowMatch(false);
                }}
              >
                {[1, 2, 3, 4, 5, 6].map((value) => (
                  <option value={value} key={value}>
                    Semester {value}
                  </option>
                ))}
              </select>
            </label>
            <button
              className="diploma-search-button"
              type="button"
              onClick={() => setShowMatch(true)}
            >
              Review this selection <ChevronRight size={17} />
            </button>
          </div>
          {showMatch && (
            <div className="diploma-match-note" role="status">
              <FileSearch size={20} />
              <div>
                <strong>
                  {selectedCohort.label} ·{" "}
                  {branch.trim() || "Branch not entered"} · Semester {semester}
                </strong>
                <p>
                  This exact admission-batch, branch and semester combination
                  has not been mapped to a verified SBTE document in this
                  catalogue yet. Use the official session index below to check
                  the Board’s current listing. We have not substituted a nearby
                  batch’s syllabus.
                </p>
              </div>
            </div>
          )}
        </section>

        <section className="diploma-sessions" aria-labelledby="sessions-title">
          <div className="diploma-sessions-heading">
            <div>
              <p className="public-eyebrow">OFFICIAL SOURCE INVENTORY</p>
              <h2 id="sessions-title">Syllabus sessions checked so far</h2>
              <p>
                These are SBTE document-session labels—not assumed admission
                cohorts. Open the original Board index for branch and semester
                details.
              </p>
            </div>
            <label className="diploma-session-search">
              <Search size={16} aria-hidden="true" />
              <span className="sr-only">Filter source sessions</span>
              <input
                type="search"
                value={sessionQuery}
                onChange={(event) => setSessionQuery(event.target.value)}
                placeholder="Find a session"
              />
            </label>
          </div>
          {filteredSessions.length ? (
            <div className="diploma-session-grid">
              {filteredSessions.map((entry) => (
                <article className="diploma-session-card" key={entry.session}>
                  <div className="diploma-session-card-top">
                    <span className={`diploma-session-status ${entry.type}`}>
                      <i aria-hidden="true" /> {entry.scope}
                    </span>
                    <ArrowUpRight size={17} aria-hidden="true" />
                  </div>
                  <h3>Session {entry.session}</h3>
                  <p>{entry.detail}</p>
                  <a href={entry.href} target="_blank" rel="noreferrer">
                    {entry.hrefLabel} <ArrowUpRight size={14} />
                  </a>
                </article>
              ))}
            </div>
          ) : (
            <p className="diploma-no-sessions" role="status">
              No checked session matches “{sessionQuery}”. Try a year such as
              2020, 2022, or 2024.
            </p>
          )}
        </section>

        <section
          className="diploma-pilot-card"
          aria-labelledby="pilot-map-title"
        >
          <span className="diploma-pilot-icon">
            <BookOpen size={22} />
          </span>
          <div>
            <p className="public-eyebrow">INTERACTIVE MAPS LIVE NOW</p>
            <h2 id="pilot-map-title">Bihar SBTE · Mechanical · Semester III</h2>
            <p>
              Nine course maps are currently published for this pilot. They are
              not a complete all-batch or all-branch catalogue.
            </p>
          </div>
          <a href={pilotCatalogPath}>
            Open the 9 course maps <ChevronRight size={16} />
          </a>
        </section>

        <section className="diploma-source-note">
          <ShieldCheck size={19} />
          <p>
            We link to SBTE’s source material rather than copying syllabus text
            into this catalogue. We’ll add a batch-specific course map only
            after its official source and applicable cohort are verified.
          </p>
          <a
            href="https://sbte.bihar.gov.in/curriculum"
            target="_blank"
            rel="noreferrer"
          >
            SBTE curriculum <ArrowUpRight size={14} />
          </a>
        </section>
      </main>
      <PublicFooter />
    </div>
  );
}
