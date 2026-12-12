"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  Bell,
  BookMarked,
  BookOpen,
  Check,
  ChevronRight,
  FileText,
  Home,
  Languages,
  Plus,
  Search,
  ShieldCheck,
  Sparkles,
  Target,
  Upload,
  Volume2,
  X,
  RotateCcw,
  ChartNoAxesColumn,
  CircleHelp,
  Library,
  ExternalLink,
} from "lucide-react";
import { copy, type Language } from "@/lib/i18n";
import { courses, type Course } from "@/lib/syllabus";
import { learningReferences } from "@/lib/references";
import { parsePdf } from "@/lib/parse-pdf";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

type Screen =
  | "landing"
  | "home"
  | "courses"
  | "upload"
  | "review"
  | "progress"
  | "sources"
  | "course"
  | "lesson"
  | "practice"
  | "exam"
  | "profile";
type Document = {
  name: string;
  role: string;
  pages?: number;
  words?: number;
  codes?: string[];
  headings?: string[];
  error?: string;
};
type Space = {
  id: string;
  title: string;
  mode: "separate" | "combined";
  docs: Document[];
  created: string;
};

const navItems: {
  id: Screen;
  label: keyof typeof copy.en;
  icon: typeof Home;
}[] = [
  { id: "home" as Screen, label: "home", icon: Home },
  { id: "courses" as Screen, label: "courses", icon: BookOpen },
  { id: "upload" as Screen, label: "upload", icon: Upload },
  { id: "review" as Screen, label: "review", icon: RotateCcw },
  { id: "progress" as Screen, label: "progress", icon: ChartNoAxesColumn },
  { id: "sources" as Screen, label: "sources", icon: Library },
];
const prettySize = (size: number) =>
  size > 1024 * 1024
    ? `${(size / 1024 / 1024).toFixed(1)} MB`
    : `${Math.ceil(size / 1024)} KB`;

export default function App() {
  const [screen, setScreen] = useState<Screen>("landing");
  const [language, setLanguage] = useState<Language>("en");
  const [deviceLanguage, setDeviceLanguage] = useState("en");
  const [spaces, setSpaces] = useState<Space[]>([]);
  const [name, setName] = useState("Learner");
  const [query, setQuery] = useState("");
  const [courseId, setCourseId] = useState("manufacturing");
  const [unitIndex, setUnitIndex] = useState(1);
  const [layer, setLayer] = useState<"core" | "deep">("core");
  const [workspaceTitle, setWorkspaceTitle] = useState("");
  const [sourceMode, setSourceMode] = useState<"separate" | "combined">(
    "separate",
  );
  const [files, setFiles] = useState<File[]>([]);
  const [role, setRole] = useState("syllabus");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [installPrompt, setInstallPrompt] = useState<Event | null>(null);
  const t = copy[language];
  const selectedCourse =
    courses.find((course) => course.id === courseId) ?? courses[0];

  useEffect(() => {
    const recommended: Language = navigator.language
      .toLowerCase()
      .startsWith("hi")
      ? "hi"
      : "en";
    setDeviceLanguage(recommended);
    setLanguage(recommended);
    try {
      const saved = localStorage.getItem("3sem-state");
      if (saved) {
        const data = JSON.parse(saved);
        setSpaces(data.spaces ?? []);
        setName(data.name ?? "Learner");
        setLanguage(data.language ?? recommended);
      }
    } catch {
      /* Start fresh if local data is unreadable. */
    }
    if ("serviceWorker" in navigator)
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    const install = (event: Event) => {
      event.preventDefault();
      setInstallPrompt(event);
    };
    window.addEventListener("beforeinstallprompt", install);
    return () => window.removeEventListener("beforeinstallprompt", install);
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "3sem-state",
      JSON.stringify({ spaces, name, language }),
    );
  }, [spaces, name, language]);

  const filteredCourses = useMemo(
    () =>
      courses.filter((course) =>
        `${course.title} ${course.code}`
          .toLowerCase()
          .includes(query.toLowerCase()),
      ),
    [query],
  );
  const openCourse = (course: Course) => {
    setCourseId(course.id);
    setScreen("course");
  };
  const beginLesson = (index = 1) => {
    setUnitIndex(index);
    setScreen("lesson");
  };
  const installApp = async () => {
    if (!installPrompt) return;
    const prompt = installPrompt as Event & { prompt: () => Promise<void> };
    await prompt.prompt();
    setInstallPrompt(null);
  };

  async function createSpace() {
    if (!files.length || !workspaceTitle.trim())
      return setMessage("Add a space name and at least one PDF.");
    setBusy(true);
    setMessage("Reading PDF text for review…");
    const docs: Document[] = await Promise.all(
      files.map(async (file, index) => {
        try {
          const result = await parsePdf(file);
          return {
            name: file.name,
            role:
              files.length > 1 && sourceMode === "combined"
                ? index === 0
                  ? "syllabus"
                  : role
                : role,
            pages: result.pages,
            words: result.words,
            codes: result.courseCodes,
            headings: result.unitHeadings,
          };
        } catch (error) {
          return {
            name: file.name,
            role,
            error: error instanceof Error ? error.message : "Read failed",
          };
        }
      }),
    );
    const created = new Date().toISOString();
    const additions: Space[] =
      sourceMode === "separate"
        ? docs.map((doc) => ({
            id: crypto.randomUUID(),
            title:
              docs.length > 1
                ? `${workspaceTitle.trim()} — ${doc.name.replace(/\.pdf$/i, "")}`
                : workspaceTitle.trim(),
            mode: "separate",
            docs: [doc],
            created,
          }))
        : [
            {
              id: crypto.randomUUID(),
              title: workspaceTitle.trim(),
              mode: "combined",
              docs,
              created,
            },
          ];
    setSpaces((current) => [...additions, ...current]);
    setFiles([]);
    setWorkspaceTitle("");
    setBusy(false);
    setScreen("upload");
    setMessage(
      "Space created. Review the extracted outline before using it as a study plan.",
    );
  }

  if (screen === "landing") {
    return (
      <LandingPage
        onEnter={() => setScreen("home")}
        onExplore={() => setScreen("courses")}
        onSources={() => setScreen("sources")}
      />
    );
  }

  const nav = (
    <nav className="nav-list" aria-label="Main navigation">
      {navItems.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          className={`nav-link ${screen === id || (id === "courses" && screen === "course") ? "active" : ""}`}
          onClick={() => setScreen(id)}
        >
          <Icon size={19} strokeWidth={1.9} />
          <span>{t[label]}</span>
          {id === "review" && <i className="nav-dot" />}
        </button>
      ))}
    </nav>
  );

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <button
          className="brand"
          onClick={() => setScreen("home")}
          aria-label="3rd-sem home"
        >
          <img
            className="brand-logo"
            src={`${basePath}/brand-logo.svg`}
            alt="3rd-sem"
            width="178"
            height="46"
          />
        </button>
        <div className="side-caption">YOUR LEARNING SPACE</div>
        {nav}
        <div className="sidebar-spacer" />
        <button className="profile-mini" onClick={() => setScreen("profile")}>
          <span className="avatar">{name.slice(0, 1).toUpperCase()}</span>
          <span>
            <b>{name}</b>
            <small>Semester III · learner</small>
          </span>
          <ChevronRight size={16} />
        </button>
        <div className="offline">
          <span className="online-dot" /> {t.offline}
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <button className="mobile-brand" onClick={() => setScreen("home")}>
            <img
              className="mobile-brand-mark"
              src={`${basePath}/icon.svg`}
              alt=""
              width="30"
              height="30"
            />
            <span>3rd-sem</span>
          </button>
          <label className="searchbox">
            <Search size={17} />
            <input
              aria-label="Search courses"
              placeholder="Search a course or topic"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />{" "}
            <kbd>⌘ K</kbd>
          </label>
          <div className="top-actions">
            <label
              className="language-select"
              title="Language recommendation can be changed"
            >
              <Languages size={16} />
              <select
                value={language}
                onChange={(event) =>
                  setLanguage(event.target.value as Language)
                }
                aria-label="Language"
              >
                <option value="en">English</option>
                <option value="hi">हिन्दी</option>
                <option value="mix">Hinglish</option>
              </select>
            </label>
            <button
              className="icon-button"
              aria-label="Notifications"
              onClick={() => setMessage("You are all caught up.")}
            >
              <Bell size={18} />
              <i />
            </button>
            <button
              className="avatar avatar-button"
              onClick={() => setScreen("profile")}
              aria-label={t.profile}
            >
              {name.slice(0, 1).toUpperCase()}
            </button>
          </div>
        </header>

        <div className="content-wrap">
          {message && (
            <div className="toast" role="status">
              <span>{message}</span>
              <button onClick={() => setMessage("")} aria-label="Dismiss">
                <X size={16} />
              </button>
            </div>
          )}
          {screen === "home" && (
            <HomePage
              t={t}
              name={name}
              onCourse={openCourse}
              onNavigate={setScreen}
            />
          )}
          {screen === "courses" && (
            <CoursesPage
              courses={filteredCourses}
              query={query}
              onCourse={openCourse}
              t={t}
            />
          )}
          {screen === "course" && (
            <CoursePage
              course={selectedCourse}
              onBack={() => setScreen("courses")}
              onLesson={beginLesson}
              t={t}
            />
          )}
          {screen === "lesson" && (
            <LessonPage
              course={selectedCourse}
              unitIndex={unitIndex}
              layer={layer}
              setLayer={setLayer}
              onBack={() => setScreen("course")}
              t={t}
            />
          )}
          {screen === "practice" && (
            <PracticePage onBack={() => setScreen("lesson")} t={t} />
          )}
          {screen === "upload" && (
            <UploadPage
              spaces={spaces}
              title={workspaceTitle}
              setTitle={setWorkspaceTitle}
              mode={sourceMode}
              setMode={setSourceMode}
              files={files}
              setFiles={setFiles}
              role={role}
              setRole={setRole}
              busy={busy}
              onCreate={createSpace}
              onRemove={(id) =>
                setSpaces((items) => items.filter((space) => space.id !== id))
              }
              onUpdate={(id, index, headings) =>
                setSpaces((items) =>
                  items.map((space) =>
                    space.id !== id
                      ? space
                      : {
                          ...space,
                          docs: space.docs.map((doc, i) =>
                            i === index ? { ...doc, headings } : doc,
                          ),
                        },
                  ),
                )
              }
              t={t}
            />
          )}
          {screen === "review" && <ReviewPage t={t} />}
          {screen === "progress" && (
            <ProgressPage onCourse={openCourse} t={t} />
          )}
          {screen === "sources" && <SourcesPage t={t} />}
          {screen === "exam" && (
            <ExamPage onBack={() => setScreen("home")} t={t} />
          )}
          {screen === "profile" && (
            <ProfilePage
              name={name}
              setName={setName}
              language={language}
              setLanguage={setLanguage}
              recommended={deviceLanguage}
              spaces={spaces.length}
              installAvailable={Boolean(installPrompt)}
              onInstall={installApp}
              t={t}
            />
          )}
        </div>
        <div className="mobile-bottom">{nav}</div>
      </main>
    </div>
  );
}

function LandingPage({
  onEnter,
  onExplore,
  onSources,
}: {
  onEnter: () => void;
  onExplore: () => void;
  onSources: () => void;
}) {
  const footerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;
    if (!("IntersectionObserver" in window)) {
      footer.classList.add("footer-is-visible");
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          footer.classList.add("footer-is-visible");
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  return (
    <main className="landing-page">
      <a className="skip-link" href="#landing-main">
        Skip to content
      </a>
      <header className="landing-nav">
        <button
          className="landing-brand"
          onClick={onEnter}
          aria-label="Open 3rd-sem workspace"
        >
          <img
            src={`${basePath}/brand-logo.svg`}
            alt="3rd-sem"
            width="210"
            height="54"
          />
        </button>
        <nav className="landing-links" aria-label="Landing page">
          <a href="#course-map">Learning paths</a>
          <a href="#how-it-works">How it works</a>
          <button onClick={onSources}>About &amp; sources</button>
        </nav>
        <button className="landing-nav-cta" onClick={onEnter}>
          Start learning <ChevronRight size={16} />
        </button>
      </header>

      <div id="landing-main">
        <section className="landing-hero">
          <div className="landing-copy">
            <div className="landing-kicker">
              <span className="landing-kicker-dot" /> LEARNING, WITH DIRECTION
            </div>
            <h1>
              A clearer way to find
              <br />
              <span>your learning path.</span>
            </h1>
            <p className="landing-lede">
              Begin with a thoughtfully organized course map. Keep sources in
              view, learn at your pace, and take the next step when you’re
              ready.
            </p>
            <div className="landing-actions">
              <button className="landing-primary" onClick={onExplore}>
                Explore learning paths <ChevronRight size={18} />
              </button>
              <a className="landing-secondary" href="#how-it-works">
                How it works
              </a>
            </div>
            <div className="landing-proof-row">
              <span>
                <Check size={15} /> Start with SBTE Mechanical · Semester III
              </span>
              <span>
                <ShieldCheck size={15} /> Human-review first
              </span>
            </div>
          </div>

          <figure
            className="journey-illustration"
            aria-label="Illustrated learning journey"
          >
            <div className="journey-label journey-label-school">SCHOOL</div>
            <div className="journey-label journey-label-entrance">
              JEE · NEET
            </div>
            <div className="journey-label journey-label-diploma">DIPLOMA</div>
            <div className="journey-label journey-label-college">COLLEGE</div>
            <svg
              viewBox="0 0 520 430"
              role="img"
              aria-labelledby="journey-title journey-desc"
            >
              <title id="journey-title">Many paths, one place to learn</title>
              <desc id="journey-desc">
                A hand-drawn path rises from an open book, joining small
                milestones and a discovery spark.
              </desc>
              <path
                d="M72 298C141 249 130 190 211 183s62-79 138-82 59-32 81-53"
                fill="none"
                stroke="#C7CDBB"
                strokeWidth="2"
                strokeDasharray="3 9"
                strokeLinecap="round"
              />
              <path
                d="M75 299C142 253 142 213 201 204s66-82 128-83 79-30 100-58"
                fill="none"
                stroke="#557351"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <circle
                cx="119"
                cy="267"
                r="8"
                fill="#C86F4A"
                stroke="#F6F2E9"
                strokeWidth="5"
              />
              <circle
                cx="203"
                cy="203"
                r="8"
                fill="#C9A15A"
                stroke="#F6F2E9"
                strokeWidth="5"
              />
              <circle
                cx="329"
                cy="120"
                r="8"
                fill="#557351"
                stroke="#F6F2E9"
                strokeWidth="5"
              />
              <path
                d="M426 37l6 13 14 6-14 6-6 14-6-14-14-6 14-6z"
                fill="#C9A15A"
              />
              <path
                d="M80 315c43-5 76 2 109 29 33-27 65-34 109-29v45c-41-4-75 4-109 30-33-26-67-34-109-30z"
                fill="#FFFCF5"
                stroke="#234538"
                strokeWidth="4"
                strokeLinejoin="round"
              />
              <path
                d="M189 344v46M94 326c31-2 62 6 95 22 34-16 65-24 96-22"
                fill="none"
                stroke="#234538"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                d="M101 335c29 0 57 8 88 24m-84-15c25 2 50 10 73 22m30-7c23-12 47-20 70-23m-70 33c24-12 49-19 74-20"
                fill="none"
                stroke="#BCC8B3"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M45 392c39 12 88 17 144 17s105-5 144-17"
                fill="none"
                stroke="#C86F4A"
                strokeWidth="2"
                strokeLinecap="round"
                opacity=".8"
              />
            </svg>
            <figcaption>
              <span className="caption-rule" />
              One thoughtful place for every next step.
            </figcaption>
            <div className="journey-availability">
              <span className="availability-mark" />
              <span>
                <b>Available now</b>
                <small>SBTE Bihar · Mechanical · Semester III</small>
              </span>
            </div>
          </figure>
        </section>

        <section
          className="landing-trust-strip"
          aria-label="Product principles"
        >
          <div>
            <span className="trust-icon">
              <BookOpen size={18} />
            </span>
            <span>
              <b>Start with a clear map</b>
              <small>Units organized around a real syllabus</small>
            </span>
          </div>
          <div>
            <span className="trust-icon trust-cyan">
              <ExternalLink size={18} />
            </span>
            <span>
              <b>Sources stay visible</b>
              <small>Links and rights notes are easy to find</small>
            </span>
          </div>
          <div>
            <span className="trust-icon trust-amber">
              <ShieldCheck size={18} />
            </span>
            <span>
              <b>People review learning content</b>
              <small>No invented lessons or answer keys</small>
            </span>
          </div>
        </section>

        <section
          className="learning-journeys"
          aria-label="Learning platform vision"
        >
          <div>
            <p className="landing-section-kicker">ONE PLATFORM, MANY GOALS</p>
            <h2>
              Different goals.
              <br />A considered place to begin.
            </h2>
          </div>
          <div
            className="journey-categories"
            aria-label="Future learning paths"
          >
            <span>
              School <small>planned</small>
            </span>
            <span>
              JEE &amp; NEET <small>planned</small>
            </span>
            <span>
              Diploma <small>available now</small>
            </span>
            <span>
              College <small>planned</small>
            </span>
          </div>
          <p className="journey-note">
            More learning paths will appear here as their course maps are
            researched and reviewed.
          </p>
        </section>

        <section className="landing-course-section" id="course-map">
          <div className="landing-section-heading">
            <div>
              <p className="landing-section-kicker">AVAILABLE LEARNING PATH</p>
              <h2>Start with the course map.</h2>
              <p>
                Browse the nine Semester III courses. Open a subject to see its
                unit structure and source notes.
              </p>
            </div>
            <button className="landing-text-link" onClick={onExplore}>
              View all courses <ChevronRight size={16} />
            </button>
          </div>
          <div className="landing-course-grid">
            {courses.map((course) => (
              <button
                className="landing-course-card"
                key={course.id}
                onClick={onExplore}
              >
                <span className={`landing-course-mark tone-${course.tone}`}>
                  {course.icon}
                </span>
                <span className="landing-course-copy">
                  <small>{course.code}</small>
                  <b>{course.short}</b>
                  <span>
                    {course.units.length
                      ? `${course.units.length} units`
                      : "Activity-based"}{" "}
                    · {course.assessment}
                  </span>
                </span>
                <ChevronRight size={16} />
              </button>
            ))}
          </div>
        </section>

        <section className="landing-how" id="how-it-works">
          <div className="landing-section-heading">
            <div>
              <p className="landing-section-kicker">A SIMPLE WAY IN</p>
              <h2>Find your place. Take the next step.</h2>
            </div>
          </div>
          <div className="landing-steps">
            <article>
              <span>01</span>
              <BookOpen size={21} />
              <h3>Find your direction</h3>
              <p>
                Choose a course map that matches the syllabus you are studying.
              </p>
            </article>
            <article>
              <span>02</span>
              <ExternalLink size={21} />
              <h3>Study with structure</h3>
              <p>
                See the units, references, and notes together in one calm
                workspace.
              </p>
            </article>
            <article>
              <span>03</span>
              <ShieldCheck size={21} />
              <h3>See what comes next</h3>
              <p>
                Track your progress; learning content waits for human and
                subject-expert review.
              </p>
            </article>
          </div>
        </section>

        <section className="landing-content-note" id="content-promise">
          <span className="content-note-icon">
            <ShieldCheck size={20} />
          </span>
          <div>
            <p className="landing-section-kicker">OUR CONTENT PROMISE</p>
            <h2>References guide the work. People approve the lessons.</h2>
            <p>
              Public access does not automatically grant reuse rights. 3rd-sem
              keeps source links visible and waits for human-authored,
              faculty-reviewed material.
            </p>
          </div>
          <button onClick={onSources}>
            Explore source notes <ChevronRight size={16} />
          </button>
        </section>
      </div>

      <footer className="landing-footer" ref={footerRef}>
        <span className="footer-motion-line" aria-hidden="true">
          <span />
        </span>
        <div className="landing-footer-main">
          <div className="footer-brand-column">
            <button className="landing-footer-brand" onClick={onEnter}>
              <img src={`${basePath}/icon.svg`} alt="" />
              <span>3rd-sem</span>
            </button>
            <p>One learning space. Many ways to grow.</p>
            <span className="footer-brand-note">
              A thoughtful platform for school, entrance preparation, diploma,
              and college learning paths.
            </span>
            <div className="footer-brand-actions">
              <button onClick={onEnter}>Explore the platform</button>
              <button onClick={onSources}>View source notes</button>
            </div>
          </div>
          <div className="footer-link-column footer-journey-column">
            <h2>Learning paths</h2>
            <p>
              Planned journeys, added as each map is researched and reviewed.
            </p>
            <ul>
              <li>
                School &amp; NCERT <small>Classes 8–12</small>
              </li>
              <li>
                Entrance preparation <small>JEE · IIT · NEET</small>
              </li>
              <li>
                Diploma <small>Semesters 3–6</small>
              </li>
              <li>College &amp; beyond</li>
            </ul>
          </div>
          <div className="footer-link-column">
            <h2>About 3rd-sem</h2>
            <a href="#how-it-works">How it works</a>
            <a href="#content-promise">Content promise</a>
            <button onClick={onSources}>Sources &amp; attributions</button>
            <button onClick={onSources}>Content rights</button>
          </div>
          <div className="footer-about-column">
            <h2>Developer &amp; licenses</h2>
            <p className="footer-developer-credit">
              Project developer: <strong>Prashant Kumar</strong>
            </p>
            <a
              className="footer-license-link"
              href={`${basePath}/SOFTWARE-LICENSE.txt`}
              target="_blank"
              rel="noreferrer"
            >
              MIT software license <ExternalLink size={13} />
            </a>
            <p className="footer-rights-note">
              The software license does not cover third-party learning content.
              Each source keeps its own rights and attribution requirements.
            </p>
          </div>
        </div>
        <div className="landing-footer-bottom">
          <span>
            © 2026 Prashant Kumar · 3rd-sem · Independent learning project · No
            board, exam, or institution affiliation implied
          </span>
          <button onClick={onSources}>
            Sources &amp; rights notes <ChevronRight size={14} />
          </button>
        </div>
      </footer>
    </main>
  );
}

function PageTitle({
  eyebrow,
  title,
  subtitle,
  action,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="page-title">
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1>{title}</h1>
        {subtitle && <p className="subheading">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

function SourcesPage({ t }: { t: typeof copy.en }) {
  return (
    <>
      <PageTitle
        eyebrow={t.sourceDirectoryEyebrow}
        title={t.sourceDirectoryTitle}
        subtitle={t.sourceDirectorySubtitle}
      />
      <div className="source-policy-note">
        <ShieldCheck size={18} />
        <p>{t.sourceRightsNotice}</p>
      </div>
      <div className="source-cards">
        {learningReferences.map((reference) => (
          <article className="source-card" key={reference.url}>
            <div className="source-card-heading">
              <span className="course-symbol sky">
                <Library size={18} />
              </span>
              <span className={`source-status ${reference.status}`}>
                {reference.status === "link-only"
                  ? t.sourceLinkOnly
                  : t.sourceRightsCheck}
              </span>
            </div>
            <p className="eyebrow">{reference.kind}</p>
            <h2>{reference.title}</h2>
            <p className="source-organization">{reference.organization}</p>
            <p className="source-note">{reference.note}</p>
            {reference.courseCodes && (
              <p className="source-mapping">
                <b>{t.mappedTo}:</b> {reference.courseCodes.join(", ")}
              </p>
            )}
            <a href={reference.url} target="_blank" rel="noreferrer">
              {t.openOriginalSource} <ExternalLink size={14} />
            </a>
          </article>
        ))}
      </div>
      <section className="source-attribution-guide">
        <h2>{t.whereCreditsGo}</h2>
        <ul>
          <li>{t.creditLesson}</li>
          <li>{t.creditDirectory}</li>
          <li>{t.creditLegal}</li>
        </ul>
      </section>
    </>
  );
}

function HomePage({
  t,
  name,
  onCourse,
  onNavigate,
}: {
  t: typeof copy.en;
  name: string;
  onCourse: (course: Course) => void;
  onNavigate: (screen: Screen) => void;
}) {
  const dayLabel = new Intl.DateTimeFormat("en-IN", {
    weekday: "long",
    month: "short",
    day: "numeric",
  })
    .format(new Date())
    .toUpperCase();
  return (
    <>
      <div className="welcome-row">
        <div>
          <p className="eyebrow">{dayLabel} · SBTE SEMESTER III</p>
          <h1>
            {t.hello}
            {name !== "Learner" ? `, ${name}` : ""}{" "}
            <span className="wave">✦</span>
          </h1>
          <p className="subheading">{t.daily}</p>
        </div>
      </div>
      <div className="preview-note">
        <CircleHelp size={14} /> Syllabus outline only. No generated lessons,
        answers or flashcards are included.
      </div>
      <div className="home-grid">
        <section className="main-column">
          <article className="continue-card">
            <div className="continue-copy">
              <span className="tag-light">
                <span className="tiny-dot" /> HUMAN-REVIEWED CONTENT GATE
              </span>
              <h2>Your syllabus map is ready</h2>
              <p>SBTE Bihar · Diploma Mechanical · Semester III</p>
              <h3>9 courses · official unit headings</h3>
              <p>
                Lesson text will appear only after it is provided and approved
                by a subject expert.
              </p>
              <button
                className="button button-light"
                onClick={() => onNavigate("courses")}
              >
                Explore course map <ChevronRight size={17} />
              </button>
            </div>
            <div className="continue-art" aria-hidden="true">
              <div className="orbit orbit-one" />
              <div className="orbit orbit-two" />
              <div className="gear-art">⚙</div>
              <span className="art-spark spark-a">✦</span>
            </div>
          </article>
          <section className="section-block">
            <div className="section-heading">
              <div>
                <p className="eyebrow">WHEN VERIFIED MATERIAL IS ADDED</p>
                <h2>{t.path}</h2>
              </div>
            </div>
            <div className="path-card">
              <PathStep
                icon={<BookOpen />}
                label={t.learn}
                detail="Teacher-approved lesson"
              />
              <span className="path-connector" />
              <PathStep
                icon={<BrainIcon />}
                label={t.recall}
                detail="Human-reviewed cards"
              />
              <span className="path-connector" />
              <PathStep
                icon={<Target />}
                label={t.practice}
                detail="Verified questions"
              />
            </div>
          </section>
          <section className="section-block">
            <div className="section-heading">
              <div>
                <p className="eyebrow">SBTE · DIPLOMA MECHANICAL</p>
                <h2>{t.allCourses}</h2>
              </div>
              <button
                className="text-button"
                onClick={() => onNavigate("courses")}
              >
                {t.viewAll} <ChevronRight size={15} />
              </button>
            </div>
            <div className="course-grid">
              {courses.slice(0, 4).map((course) => (
                <CourseCard
                  key={course.id}
                  course={course}
                  onClick={() => onCourse(course)}
                />
              ))}
            </div>
          </section>
        </section>
        <aside className="right-column">
          <article className="focus-card">
            <div className="section-heading">
              <div>
                <p className="eyebrow">REVIEW QUEUE</p>
                <h3>No cards yet</h3>
              </div>
              <span className="focus-icon">
                <RotateCcw size={18} />
              </span>
            </div>
            <p className="micro-copy">
              Flashcards will be added from human-authored, approved material
              only.
            </p>
            <button className="button button-outline" disabled>
              Waiting for reviewed content
            </button>
          </article>
          <article className="exam-card">
            <span className="exam-icon">
              <ClipboardIcon />
            </span>
            <div>
              <b>Exam practice</b>
              <p>Questions are not published yet.</p>
            </div>
            <button
              className="round-arrow"
              onClick={() => onNavigate("exam")}
              aria-label={t.exam}
            >
              <ChevronRight size={17} />
            </button>
          </article>
          <div className="privacy-note">
            <ShieldCheck size={15} />
            <span>
              PDF text is parsed for outline review, not saved as lesson
              content.
            </span>
          </div>
        </aside>
      </div>
    </>
  );
}

function PathStep({
  icon,
  label,
  detail,
  done,
}: {
  icon: React.ReactNode;
  label: string;
  detail: string;
  done?: boolean;
}) {
  return (
    <div className={`path-step ${done ? "step-done" : ""}`}>
      <span className="path-icon">{done ? <Check size={20} /> : icon}</span>
      <b>{label}</b>
      <small>{detail}</small>
    </div>
  );
}
function BrainIcon() {
  return <Sparkles size={19} />;
}
function ClipboardIcon() {
  return <FileText size={18} />;
}

function CourseCard({
  course,
  onClick,
}: {
  course: Course;
  onClick: () => void;
}) {
  return (
    <button className="course-card" onClick={onClick}>
      <span className={`course-symbol ${course.tone}`}>{course.icon}</span>
      <span className="course-card-top">
        <small>{course.code}</small>
        <span className="course-progress">Outline</span>
      </span>
      <b>{course.short}</b>
      <small>
        {course.units.length
          ? `${course.units.length} units`
          : "Activity-based"}{" "}
        <span>·</span> {course.assessment}
      </small>
    </button>
  );
}

function CoursesPage({
  courses: list,
  query,
  onCourse,
  t,
}: {
  courses: Course[];
  query: string;
  onCourse: (course: Course) => void;
  t: typeof copy.en;
}) {
  return (
    <>
      <PageTitle
        eyebrow="YOUR LEARNING LIBRARY"
        title={t.allCourses}
        subtitle="A clear map of what your semester asks you to learn."
        action={<span className="pill-count">{list.length} courses</span>}
      />
      {query && <p className="result-note">Showing results for “{query}”</p>}
      <div className="catalog-grid">
        {list.map((course) => (
          <CourseCard
            key={course.id}
            course={course}
            onClick={() => onCourse(course)}
          />
        ))}
      </div>
      <div className="source-banner">
        <ShieldCheck size={19} />
        <span>
          Course titles and unit map are based on the uploaded SBTE Bihar
          Semester III curriculum. Topic-level content is being reviewed before
          publication.
        </span>
      </div>
    </>
  );
}

function CoursePage({
  course,
  onBack,
  onLesson,
  t,
}: {
  course: Course;
  onBack: () => void;
  onLesson: (index: number) => void;
  t: typeof copy.en;
}) {
  return (
    <>
      <button className="back-link" onClick={onBack}>
        <ArrowLeft size={16} /> {t.courses}
      </button>
      <div className="course-hero">
        <span className={`course-symbol large ${course.tone}`}>
          {course.icon}
        </span>
        <div>
          <p className="eyebrow">SBTE BIHAR · SEMESTER III · {course.code}</p>
          <h1>{course.title}</h1>
          <p className="subheading">
            {course.assessment} <span>·</span>{" "}
            {course.units.length
              ? `${course.units.length} official units`
              : "Activity-based course"}
          </p>
        </div>
        <span className="hero-progress">
          Outline<small>content pending</small>
        </span>
      </div>
      <div className="unit-toolbar">
        <div>
          <p className="eyebrow">YOUR COURSE MAP</p>
          <h2>Learn each unit in two layers</h2>
        </div>
        <span className="layer-chip">
          <span /> {t.medium} <span className="separator">/</span> {t.hard}
        </span>
      </div>
      <div className="unit-list">
        {course.units.map((unit, index) => (
          <button
            key={unit.id}
            className="unit-row"
            onClick={() => onLesson(index)}
          >
            <span className="unit-number">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="unit-copy">
              <small>UNIT {String(index + 1).padStart(2, "0")}</small>
              <b>{unit.title}</b>
              <span>
                Official unit title · subject content pending human review
              </span>
            </span>
            <span className="unit-status">Outline only</span>
            <ChevronRight size={18} />
          </button>
        ))}
      </div>
      <p className="source-note">
        Coverage follows the confirmed syllabus outline. Use the upload review
        to correct any parsing differences.
      </p>
    </>
  );
}

function LessonPage({
  course,
  unitIndex,
  layer,
  setLayer,
  onBack,
  t,
}: {
  course: Course;
  unitIndex: number;
  layer: "core" | "deep";
  setLayer: (layer: "core" | "deep") => void;
  onBack: () => void;
  t: typeof copy.en;
}) {
  const unit = course.units[unitIndex] ?? course.units[0];
  return (
    <>
      <button className="back-link" onClick={onBack}>
        <ArrowLeft size={16} /> {course.short}
      </button>
      <div className="lesson-heading">
        <p className="eyebrow">
          {course.title} / UNIT {String(unitIndex + 1).padStart(2, "0")}
        </p>
        <h1>{unit.title}</h1>
        <p className="subheading">
          Lesson content is held until a human subject expert approves it.
        </p>
      </div>
      <div className="lesson-layout">
        <article className="lesson-main">
          <div
            className="layer-switch"
            role="group"
            aria-label="Difficulty layer"
          >
            <button
              className={layer === "core" ? "selected" : ""}
              onClick={() => setLayer("core")}
            >
              {t.medium}
            </button>
            <button
              className={layer === "deep" ? "selected" : ""}
              onClick={() => setLayer("deep")}
            >
              {t.hard}
            </button>
          </div>
          <div className="lesson-copy">
            <span className="lesson-label">
              <ShieldCheck size={15} /> HUMAN-AUTHORED CONTENT ONLY
            </span>
            <h2>
              {layer === "core" ? "Core lesson pending" : "Deep lesson pending"}
            </h2>
            <p>
              The official unit outline is listed here. Explanations, examples,
              figures and answers will be added only from teacher-authored or
              approved source material; this prototype contains no AI-written
              subject lesson.
            </p>
          </div>
          <div className="lesson-actions">
            <button className="listen-button" disabled>
              <Volume2 size={18} /> Voice lesson needs an approved script
            </button>
            <button className="button button-primary full-button" disabled>
              Practice opens after question review
            </button>
          </div>
          <div className="lesson-source">
            <ShieldCheck size={15} />
            <span>
              Source: uploaded SBTE Bihar syllabus · course {course.code}.
              Detailed topic mapping is awaiting human verification.
            </span>
          </div>
        </article>
        <aside className="lesson-aside">
          <div className="aside-card">
            <p className="eyebrow">CONTENT CHECKLIST</p>
            <h3>Not published yet</h3>
            <div className="keyword-list">
              <span>Source notes</span>
              <span>Expert review</span>
              <span>Answer check</span>
            </div>
          </div>
          <div className="aside-card green-card">
            <span className="aside-illustration">✦</span>
            <b>Two levels, one syllabus</b>
            <p>
              Core and Deep will share the same official unit coverage after
              lessons are reviewed.
            </p>
          </div>
        </aside>
      </div>
    </>
  );
}

function PracticePage({
  onBack,
  t,
}: {
  onBack: () => void;
  t: typeof copy.en;
}) {
  return (
    <>
      <button className="back-link" onClick={onBack}>
        <ArrowLeft size={16} /> {t.courses}
      </button>
      <div className="practice-wrap">
        <span className="review-big-icon">
          <Target size={22} />
        </span>
        <p className="eyebrow">PRACTICE CONTENT GATE</p>
        <h1>Questions are not published yet</h1>
        <p className="subheading">
          Questions and answer explanations will be added only from
          subject-expert-approved material. No generated answer key is included
          in this prototype.
        </p>
      </div>
    </>
  );
}

function UploadPage({
  spaces,
  title,
  setTitle,
  mode,
  setMode,
  files,
  setFiles,
  role,
  setRole,
  busy,
  onCreate,
  onRemove,
  onUpdate,
  t,
}: {
  spaces: Space[];
  title: string;
  setTitle: (value: string) => void;
  mode: "separate" | "combined";
  setMode: (value: "separate" | "combined") => void;
  files: File[];
  setFiles: (value: File[]) => void;
  role: string;
  setRole: (value: string) => void;
  busy: boolean;
  onCreate: () => void;
  onRemove: (id: string) => void;
  onUpdate: (id: string, index: number, headings: string[]) => void;
  t: typeof copy.en;
}) {
  return (
    <>
      <PageTitle
        eyebrow="YOUR MATERIALS, YOUR SPACE"
        title="Build a learning space"
        subtitle="Add more than one syllabus or bring supporting PDFs together. You choose how they are organised."
      />
      <div className="upload-layout">
        <section className="upload-form">
          <div className="mode-picker">
            <button
              className={mode === "separate" ? "mode-active" : ""}
              onClick={() => setMode("separate")}
            >
              <BookMarked size={18} />
              <span>
                <b>Separate syllabus</b>
                <small>Make its own learning path</small>
              </span>
            </button>
            <button
              className={mode === "combined" ? "mode-active" : ""}
              onClick={() => setMode("combined")}
            >
              <FileText size={18} />
              <span>
                <b>One syllabus + sources</b>
                <small>Join syllabus, pattern and notes</small>
              </span>
            </button>
          </div>
          <label className="field-label">
            Learning space name
            <input
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="e.g. SBTE Mechanical · Semester III"
            />
          </label>
          <div className="upload-drop">
            <input
              id="pdf-files"
              type="file"
              accept="application/pdf,.pdf"
              multiple
              onChange={(event) =>
                setFiles(Array.from(event.target.files ?? []))
              }
            />
            <label htmlFor="pdf-files" className="drop-content">
              <span className="upload-icon">
                <Upload size={20} />
              </span>
              <b>{t.chooseFile}</b>
              <small>Choose multiple PDFs · up to 15 MB each</small>
              <span className="button button-outline">Browse files</span>
            </label>
          </div>
          {files.length > 0 && (
            <div className="file-list">
              {files.map((file, index) => (
                <div className="file-row" key={`${file.name}${index}`}>
                  <FileText size={17} />
                  <span>
                    <b>{file.name}</b>
                    <small>
                      {prettySize(file.size)} ·{" "}
                      {mode === "combined" && index === 0
                        ? "Main syllabus"
                        : role}
                    </small>
                  </span>
                  <button
                    onClick={() =>
                      setFiles(files.filter((_, i) => i !== index))
                    }
                    aria-label={`Remove ${file.name}`}
                  >
                    <X size={16} />
                  </button>
                </div>
              ))}
            </div>
          )}
          <label className="field-label">
            {mode === "combined" ? "Type of supporting file" : "Document type"}
            <select
              value={role}
              onChange={(event) => setRole(event.target.value)}
            >
              <option value="syllabus">Syllabus</option>
              <option value="exam_pattern">Exam pattern / blueprint</option>
              <option value="notes">Class notes</option>
              <option value="other">Other reference</option>
            </select>
          </label>
          <button
            className="button button-primary full-button"
            onClick={onCreate}
            disabled={busy}
          >
            {busy ? (
              <>
                <span className="spinner" /> Reading files…
              </>
            ) : (
              <>
                {t.save} <ChevronRight size={17} />
              </>
            )}
          </button>
          <p className="privacy-note">
            <ShieldCheck size={15} /> PDFs are parsed locally in this browser
            and are not uploaded. Only filenames and outline metadata are saved
            in this browser.
          </p>
        </section>
        <aside className="upload-aside">
          <div className="aside-card">
            <span className="upload-aside-icon">
              <Sparkles size={19} />
            </span>
            <h3>Before a study path is made</h3>
            <ul>
              <li>Check course names and unit headings.</li>
              <li>Correct any scanned or misread pages.</li>
              <li>Confirm the outline before lesson generation.</li>
            </ul>
            <div className="info-note">
              <CircleHelp size={15} />
              <span>
                Scanned-image PDFs may need OCR; this preview only reads
                selectable PDF text.
              </span>
            </div>
          </div>
          <div className="source-banner">
            <Check size={17} />
            <span>
              Your language and learning layer can be changed any time.
            </span>
          </div>
        </aside>
      </div>
      <section className="spaces-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">YOUR UPLOADS</p>
            <h2>Learning spaces</h2>
          </div>
          <span className="pill-count">{spaces.length} spaces</span>
        </div>
        {spaces.length === 0 ? (
          <div className="empty-state">
            <span>
              <BookOpen size={22} />
            </span>
            <b>{t.empty}</b>
            <small>Upload a syllabus to create your first path.</small>
          </div>
        ) : (
          <div className="spaces-list">
            {spaces.map((space) => (
              <article className="space-card" key={space.id}>
                <div className="space-card-title">
                  <span className="space-symbol">
                    <BookMarked size={18} />
                  </span>
                  <div>
                    <b>{space.title}</b>
                    <small>
                      {space.mode === "combined"
                        ? "Combined source set"
                        : "Independent syllabus"}{" "}
                      · {space.docs.length} {t.source}
                    </small>
                  </div>
                  <button
                    className="remove-button"
                    onClick={() => onRemove(space.id)}
                    aria-label={`Delete ${space.title}`}
                  >
                    <X size={16} />
                  </button>
                </div>
                <div className="doc-results">
                  {space.docs.map((doc, i) => (
                    <div className="document-review" key={`${doc.name}${i}`}>
                      <div className="doc-result">
                        <FileText size={16} />
                        <div>
                          <b>{doc.name}</b>
                          <small>
                            {doc.error
                              ? doc.error
                              : `${doc.pages ?? "?"} pages · ${doc.headings?.length ?? 0} unit headings found · needs your review`}
                          </small>
                        </div>
                        <span
                          className={`status-pill ${doc.error ? "status-error" : ""}`}
                        >
                          {doc.error ? "Retry" : "Review"}
                        </span>
                      </div>
                      {Boolean(doc.headings?.length) && (
                        <details className="outline-review">
                          <summary>
                            Edit extracted outline ({doc.headings?.length}{" "}
                            headings)
                          </summary>
                          <textarea
                            aria-label={`Review headings from ${doc.name}`}
                            rows={Math.min(doc.headings?.length ?? 3, 8)}
                            value={doc.headings?.join("\n")}
                            onChange={(event) =>
                              onUpdate(
                                space.id,
                                i,
                                event.target.value.split("\n").filter(Boolean),
                              )
                            }
                          />
                          <small>
                            Check spelling and page references before confirming
                            this syllabus.
                          </small>
                        </details>
                      )}
                    </div>
                  ))}
                </div>
                {space.docs.some((doc) => doc.codes?.length) && (
                  <p className="detected-codes">
                    Detected course codes:{" "}
                    {space.docs
                      .flatMap((doc) => doc.codes ?? [])
                      .slice(0, 8)
                      .join(" · ")}
                  </p>
                )}
              </article>
            ))}
          </div>
        )}
      </section>
    </>
  );
}

function ReviewPage({ t }: { t: typeof copy.en }) {
  return (
    <>
      <PageTitle
        eyebrow="MEMORY PRACTICE"
        title={t.due}
        subtitle="Review sessions start after source material and questions are approved."
      />
      <div className="review-layout">
        <section className="review-main-card">
          <span className="review-big-icon">
            <RotateCcw size={22} />
          </span>
          <p className="eyebrow">HUMAN-REVIEWED MATERIAL ONLY</p>
          <h2>No flashcards published</h2>
          <p>
            Cards will be created from approved lesson notes, with their source
            and reviewer recorded. There are no generated cards in this build.
          </p>
          <button className="button button-outline" disabled>
            Waiting for approved material
          </button>
        </section>
        <aside className="review-side">
          <div className="aside-card">
            <p className="eyebrow">SPACED REVIEW</p>
            <h3>Ready when content is ready</h3>
            <p className="subheading">
              No practice schedule is fabricated. The review queue will use real
              learner responses once validated cards exist.
            </p>
          </div>
        </aside>
      </div>
    </>
  );
}

function ProgressPage({
  onCourse,
  t,
}: {
  onCourse: (course: Course) => void;
  t: typeof copy.en;
}) {
  return (
    <>
      <PageTitle
        eyebrow="YOUR LEARNING, MADE VISIBLE"
        title="Progress that points to what's next"
        subtitle="See your path through the official course map—not a mystery AI score."
      />
      <div className="stats-grid">
        <Stat value="—" label="Readiness not measured" icon={<BrainIcon />} />
        <Stat
          value="0"
          label="Approved practice checks"
          icon={<Check size={18} />}
        />
        <Stat
          value="9"
          label="Courses in this outline"
          icon={<BookOpen size={18} />}
        />
        <Stat
          value="2"
          label="Layers per topic"
          icon={<Sparkles size={18} />}
        />
      </div>
      <section className="progress-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">COURSE COVERAGE</p>
            <h2>Where you are</h2>
          </div>
          <span className="pill-count">Semester III</span>
        </div>
        <div className="progress-courses">
          {courses.map((course) => (
            <button
              key={course.id}
              className="progress-course"
              onClick={() => onCourse(course)}
            >
              <span className={`course-symbol ${course.tone}`}>
                {course.icon}
              </span>
              <span className="progress-course-title">
                <b>{course.short}</b>
                <small>
                  {course.units.length} units · {course.assessment}
                </small>
                <small>Outline only · content pending review</small>
              </span>
              <ChevronRight size={16} />
            </button>
          ))}
        </div>
      </section>
      <div className="source-banner">
        <ShieldCheck size={18} />
        <span>
          Progress is not measured yet. It will begin only after reviewed course
          materials and learner practice are available.
        </span>
      </div>
    </>
  );
}
function Stat({
  value,
  label,
  icon,
}: {
  value: string;
  label: string;
  icon: React.ReactNode;
}) {
  return (
    <article className="stat-card">
      <span>{icon}</span>
      <b>{value}</b>
      <small>{label}</small>
    </article>
  );
}

function ExamPage({ onBack, t }: { onBack: () => void; t: typeof copy.en }) {
  return (
    <>
      <button className="back-link" onClick={onBack}>
        <ArrowLeft size={16} /> {t.home}
      </button>
      <PageTitle
        eyebrow="EXAM PREPARATION"
        title="Exam practice is not published yet"
        subtitle="The official assessment scheme and human-reviewed question bank must be confirmed first."
      />
      <div className="exam-setup">
        <div className="exam-setup-heading">
          <span className="exam-setup-icon">
            <Target size={22} />
          </span>
          <div>
            <h2>SBTE Semester III</h2>
            <p>Questions and marks blueprint await expert validation.</p>
          </div>
        </div>
        <div className="exam-options">
          <span>
            <Check size={15} /> Match the uploaded course outcomes
          </span>
          <span>
            <Check size={15} /> Verify answers with a subject expert
          </span>
          <span>
            <Check size={15} /> Publish only approved materials
          </span>
        </div>
        <div className="exam-disclaimer">
          No AI-generated questions or answer keys are included. This is not an
          official question paper.
        </div>
        <button className="button button-outline" disabled>
          Waiting for reviewed content
        </button>
      </div>
    </>
  );
}

function ProfilePage({
  name,
  setName,
  language,
  setLanguage,
  recommended,
  spaces,
  installAvailable,
  onInstall,
  t,
}: {
  name: string;
  setName: (value: string) => void;
  language: Language;
  setLanguage: (value: Language) => void;
  recommended: string;
  spaces: number;
  installAvailable: boolean;
  onInstall: () => void;
  t: typeof copy.en;
}) {
  return (
    <>
      <PageTitle
        eyebrow="YOUR SPACE, YOUR WAY"
        title={t.profile}
        subtitle="Set up a learning experience that feels comfortable to you."
      />
      <div className="profile-layout">
        <section className="profile-panel">
          <div className="profile-header">
            <span className="avatar avatar-large">
              {name.slice(0, 1).toUpperCase()}
            </span>
            <div>
              <p className="eyebrow">LEARNER</p>
              <h2>{name}</h2>
              <small>Semester III · {spaces} learning spaces</small>
            </div>
          </div>
          <label className="field-label">
            Display name
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
          </label>
          <label className="field-label">
            {t.language}{" "}
            <small className="recommend-tag">Recommended for this device</small>
            <select
              value={language}
              onChange={(event) => setLanguage(event.target.value as Language)}
            >
              <option value="en">
                English {recommended === "en" ? "· recommended" : ""}
              </option>
              <option value="hi">
                हिन्दी {recommended === "hi" ? "· recommended" : ""}
              </option>
              <option value="mix">Hinglish</option>
            </select>
          </label>
          {installAvailable && (
            <button className="button button-outline" onClick={onInstall}>
              <Plus size={16} /> Install 3rd-sem app
            </button>
          )}
        </section>
        <aside className="brand-panel">
          <div className="brand-art">
            <img
              src={`${basePath}/brand-logo.svg`}
              alt="3rd-sem logo: an open book, drafting nodes and focus point"
            />
          </div>
          <div>
            <p className="eyebrow">BUILT FOR YOUR SYLLABUS</p>
            <h3>Learn a little. Remember a lot.</h3>
            <p>
              Short lessons, a clear path, and two levels of depth—made to grow
              with the way you learn.
            </p>
          </div>
          <div className="privacy-line">
            <ShieldCheck size={17} /> Your learning data stays in this browser
            demo.
          </div>
        </aside>
      </div>
      <div className="source-banner">
        <ShieldCheck size={18} />
        <span>
          Private by design: this prototype doesn't sign you in or upload your
          PDFs to cloud storage. Supabase auth and synced accounts need project
          credentials before launch.
        </span>
      </div>
    </>
  );
}
