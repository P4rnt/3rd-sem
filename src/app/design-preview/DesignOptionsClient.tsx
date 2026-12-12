"use client";

import { useMemo, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  FileText,
  GraduationCap,
  Library,
  Search,
  ShieldCheck,
  School,
  Target,
} from "lucide-react";
import { courses } from "@/lib/syllabus";

const pageOptions = [
  {
    id: "home",
    name: "Home page",
    summary: "First impression · live offer · one clear next step",
  },
  {
    id: "paths",
    name: "Study paths",
    summary: "School · JEE · NEET · Diploma · video demo",
  },
  {
    id: "maps",
    name: "Live course maps",
    summary: "Nine Bihar SBTE Mechanical Semester III maps",
  },
  {
    id: "sources",
    name: "Sources & review",
    summary: "Evidence, rights, verification and review status",
  },
] as const;

type PageId = (typeof pageOptions)[number]["id"];
type Direction = "editorial" | "index" | "guided";

const directions: {
  id: Direction;
  letter: string;
  name: string;
  description: string;
}[] = [
  {
    id: "editorial",
    letter: "A",
    name: "Editorial",
    description: "Calm, roomy reading layout; one strong headline and clear source notes.",
  },
  {
    id: "index",
    letter: "B",
    name: "Syllabus-first",
    description: "Search and course information come first; compact, easy to scan.",
  },
  {
    id: "guided",
    letter: "C",
    name: "Guided",
    description: "Short steps and audience cards help a learner decide where to begin.",
  },
];

const paths = [
  { label: "School · Class 8–12", status: "Planned", icon: School },
  { label: "JEE Main & Advanced", status: "Planned", icon: Target },
  { label: "NEET UG", status: "Planned", icon: GraduationCap },
  { label: "Diploma · Mechanical III", status: "Live · 9 maps", icon: Library },
];

export default function DesignOptionsClient() {
  const [activePage, setActivePage] = useState<PageId>("home");
  const [selected, setSelected] = useState<Partial<Record<PageId, Direction>>>({});
  const selectedSummary = useMemo(
    () =>
      pageOptions
        .map((page) => {
          const direction = directions.find((item) => item.id === selected[page.id]);
          return direction ? `${page.name}: ${direction.letter} — ${direction.name}` : null;
        })
        .filter(Boolean),
    [selected],
  );

  return (
    <main className="design-options-page">
      <header className="design-options-header">
        <a className="design-options-brand" href="../">
          <span className="design-options-mark">3</span>
          <span>3rd-sem <small>DESIGN REVIEW</small></span>
        </a>
        <p>Pick one direction for each page. Nothing on the live site changes until you choose.</p>
      </header>

      <section className="design-options-intro" aria-labelledby="design-options-title">
        <p className="design-options-kicker">FOUR CORE PUBLIC PAGES · THREE OPTIONS EACH</p>
        <h1 id="design-options-title">Kaunsa layout aapke liye sahi lagta hai?</h1>
        <p>
          Har page ke teen alag structure dekhein—desktop aur mobile dono ke liye.
          Ek page par A, B ya C chunein; phir agle page ke liye bhi apni choice batayein.
        </p>
        <div className="design-options-note">
          <ShieldCheck size={18} />
          <span>Live information hi use ki hai: 9 Diploma maps available; baaki study paths planned. Source-PDF verification aur expert sign-off ko pending hi dikhaya hai.</span>
        </div>
      </section>

      <nav className="design-page-tabs" aria-label="Choose a page to preview">
        {pageOptions.map((page, index) => (
          <button
            key={page.id}
            type="button"
            className={activePage === page.id ? "is-active" : ""}
            onClick={() => setActivePage(page.id)}
          >
            <span>0{index + 1}</span>{page.name}
            {selected[page.id] && <b>✓</b>}
          </button>
        ))}
      </nav>

      {pageOptions.filter((page) => page.id === activePage).map((page) => (
        <section className="design-page-options" key={page.id} aria-labelledby={`${page.id}-option-title`}>
          <div className="design-page-heading">
            <div>
              <p className="design-options-kicker">PAGE {String(pageOptions.findIndex((item) => item.id === page.id) + 1).padStart(2, "0")}</p>
              <h2 id={`${page.id}-option-title`}>{page.name}</h2>
            </div>
            <p>{page.summary}</p>
          </div>
          <div className="design-option-grid">
            {directions.map((direction) => {
              const isSelected = selected[page.id] === direction.id;
              return (
                <article className={`design-option-card ${isSelected ? "is-selected" : ""}`} key={direction.id}>
                  <div className="design-option-card-head">
                    <span className="design-option-letter">{direction.letter}</span>
                    <div><h3>{direction.name}</h3><p>{direction.description}</p></div>
                  </div>
                  <MiniPreview page={page.id} direction={direction.id} />
                  <button
                    className="design-select-button"
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelected((current) => ({ ...current, [page.id]: direction.id }))}
                  >
                    {isSelected ? "Selected ✓" : `Choose ${direction.letter}`}
                  </button>
                </article>
              );
            })}
          </div>
        </section>
      ))}

      <section className="design-choice-summary" aria-live="polite">
        <div>
          <p className="design-options-kicker">YOUR SELECTION</p>
          <h2>{selectedSummary.length ? "Choices so far" : "Abhi koi option select nahi hua"}</h2>
        </div>
        {selectedSummary.length ? (
          <>
            <ul>{selectedSummary.map((item) => <li key={item}>{item}</li>)}</ul>
            <p>Baaki page options dekhne ke baad apni final choices yahin se mujhe message kar dein.</p>
          </>
        ) : (
          <p>Har page ke liye ek option chunein. Aap baad mein bhi choice badal sakte hain.</p>
        )}
      </section>
      <footer className="design-options-footer">
        Review only · designs abhi final nahi hain · live maps ka scope wahi rahega: Mechanical Semester III ke 9 course maps.
      </footer>
    </main>
  );
}

function MiniPreview({ page, direction }: { page: PageId; direction: Direction }) {
  if (page === "home") return <HomePreview direction={direction} />;
  if (page === "paths") return <PathsPreview direction={direction} />;
  if (page === "maps") return <MapsPreview direction={direction} />;
  return <SourcesPreview direction={direction} />;
}

function PreviewChrome({ children, direction }: { children: React.ReactNode; direction: Direction }) {
  return (
    <div className={`mini-site mini-${direction}`}>
      <div className="mini-nav"><b>3rd-sem</b><span>Paths</span><span>Sources</span><i /></div>
      <div className="mini-content">{children}</div>
    </div>
  );
}

function HomePreview({ direction }: { direction: Direction }) {
  if (direction === "editorial") {
    return (
      <PreviewChrome direction={direction}>
        <div className="mini-hero editorial-hero">
          <div>
            <small>CLASS 8–12 · JEE · NEET · DIPLOMA</small>
            <h4>Syllabus maps for students</h4>
            <b className="mini-live-badge">9 Diploma maps are live now</b>
            <p>Mechanical Semester III is live; school and exam paths are planned.</p>
            <button>View Live Course Maps →</button>
          </div>
          <img src="https://images.pexels.com/photos/18650478/pexels-photo-18650478.jpeg?auto=compress&cs=tinysrgb&w=700" alt="Two children reading together in a classroom" />
        </div>
      </PreviewChrome>
    );
  }
  if (direction === "index") {
    return (
      <PreviewChrome direction={direction}>
        <small>START WITH WHAT'S LIVE</small>
        <div className="mini-index-hero"><h4>Find your syllabus map</h4><span>9 Diploma maps · Mechanical Semester III</span></div>
        <div className="mini-search"><Search size={12} /> Search class, board or course</div>
        <div className="mini-path-row"><b>Diploma Mechanical · Semester III</b><span>LIVE · 9 MAPS</span></div>
        <button>View Live Course Maps →</button>
      </PreviewChrome>
    );
  }
  return (
    <PreviewChrome direction={direction}>
      <small>CHOOSE YOUR STUDY PATH</small>
      <h4>What are you studying?</h4>
      <div className="mini-audience-grid">
        {paths.map(({ label, status, icon: Icon }) => <div key={label}><Icon size={13} /><b>{label}</b><span>{status}</span></div>)}
      </div>
      <button>View Live Course Maps →</button>
    </PreviewChrome>
  );
}

function PathsPreview({ direction }: { direction: Direction }) {
  if (direction === "editorial") {
    return (
      <PreviewChrome direction={direction}>
        <small>STUDY PATHS</small><h4>Choose by class, exam or course</h4>
        <div className="mini-path-stack">{paths.map((path) => <div key={path.label}><b>{path.label}</b><span>{path.status}</span></div>)}</div>
      </PreviewChrome>
    );
  }
  if (direction === "index") {
    return (
      <PreviewChrome direction={direction}>
        <div className="mini-index-hero"><h4>Find your path</h4><span>Search by class, exam or course</span></div>
        <div className="mini-search"><Search size={12} /> Class 10, JEE, Diploma…</div>
        <div className="mini-filter-row"><span>All</span><span>School</span><span>Entrance</span><span>Diploma</span></div>
        <div className="mini-path-stack">{paths.slice(0, 3).map((path) => <div key={path.label}><b>{path.label}</b><span>{path.status}</span></div>)}</div>
      </PreviewChrome>
    );
  }
  return (
    <PreviewChrome direction={direction}>
      <small>YOUR NEXT STEP</small><h4>Choose a place to begin</h4>
      <div className="mini-audience-grid">{paths.map(({ label, status, icon: Icon }) => <div key={label}><Icon size={13} /><b>{label}</b><span>{status}</span></div>)}</div>
    </PreviewChrome>
  );
}

function MapsPreview({ direction }: { direction: Direction }) {
  const sample = courses.slice(0, 4);
  if (direction === "editorial") {
    return (
      <PreviewChrome direction={direction}>
        <small>LIVE PILOT · MECHANICAL · SEMESTER III</small><h4>Nine course maps</h4>
        <p>Unit headings for the Bihar SBTE Diploma Mechanical Semester III pilot.</p>
        <div className="mini-map-list">{sample.slice(0, 3).map((course) => <div key={course.id}><b>{course.code}</b><span>{course.short}</span><ArrowRight size={12} /></div>)}</div>
      </PreviewChrome>
    );
  }
  if (direction === "index") {
    return (
      <PreviewChrome direction={direction}>
        <div className="mini-index-hero"><h4>Course maps</h4><span>9 maps · Semester III</span></div>
        <div className="mini-search"><Search size={12} /> Search name or course code</div>
        <div className="mini-table"><div><b>CODE</b><b>COURSE</b><b>MAP</b></div>{sample.slice(0, 3).map((course) => <div key={course.id}><span>{course.code}</span><span>{course.short}</span><span>Open →</span></div>)}</div>
      </PreviewChrome>
    );
  }
  return (
    <PreviewChrome direction={direction}>
      <small>START WITH A COURSE</small><h4>Pick a map to open</h4>
      <div className="mini-map-grid">{sample.slice(0, 3).map((course) => <div key={course.id}><b>{course.code}</b><strong>{course.short}</strong><span>{course.units.length ? `${course.units.length} units` : "Activity-based"}</span></div>)}</div>
      <p>9 maps live · exact source-check status shown before lessons.</p>
    </PreviewChrome>
  );
}

function SourcesPreview({ direction }: { direction: Direction }) {
  if (direction === "editorial") {
    return (
      <PreviewChrome direction={direction}>
        <small>SOURCES & REVIEW</small><h4>See what supports each map</h4>
        <div className="mini-source-panel"><div><ShieldCheck size={13} /><b>Official syllabus portal</b><span>Link listed</span></div><div><FileText size={13} /><b>PDF map check</b><span>Not recorded</span></div><div><BookOpen size={13} /><b>Expert sign-off</b><span>Not recorded</span></div></div>
      </PreviewChrome>
    );
  }
  if (direction === "index") {
    return (
      <PreviewChrome direction={direction}>
        <div className="mini-index-hero"><h4>Sources & review</h4><span>Open the source, then check status</span></div>
        <div className="mini-table mini-source-table"><div><b>ITEM</b><b>STATUS</b></div><div><span>SBTE syllabus portal</span><span>Link listed</span></div><div><span>PDF-by-PDF map check</span><span>Not recorded</span></div><div><span>Expert sign-off</span><span>Not recorded</span></div></div>
      </PreviewChrome>
    );
  }
  return (
    <PreviewChrome direction={direction}>
      <small>HOW WE CHECK</small><h4>Know what's checked—and what isn't</h4>
      <div className="mini-review-steps"><div><b>01</b><span>Open the official syllabus link</span></div><div><b>02</b><span>Compare map headings with the PDF</span></div><div><b>03</b><span>Show reviewer sign-off before lessons</span></div></div>
      <p>Current map-by-map verification and expert sign-off are not recorded.</p>
    </PreviewChrome>
  );
}
