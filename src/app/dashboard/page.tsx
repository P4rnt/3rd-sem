"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Bell,
  BookOpen,
  ChartNoAxesColumn,
  ChevronRight,
  CircleHelp,
  FileText,
  Home,
  Languages,
  Library,
  RotateCcw,
  Search,
  ShieldCheck,
  Sparkles,
  Target,
  Upload,
  X,
} from "lucide-react";
import { copy, type Language } from "@/lib/i18n";
import { courses, type Course } from "@/lib/syllabus";
import { CourseIcon } from "@/components/course-icon";
import { coursePath, pilotCatalogPath, sitePath } from "@/lib/site-path";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

type Screen =
  | "home"
  | "courses"
  | "upload"
  | "review"
  | "progress"
  | "sources"
  | "profile";

const navItems: { id: Screen; label: keyof typeof copy.en; icon: typeof Home }[] =
  [
    { id: "home", label: "home", icon: Home },
    { id: "courses", label: "courses", icon: BookOpen },
    { id: "upload", label: "upload", icon: Upload },
    { id: "review", label: "review", icon: RotateCcw },
    { id: "progress", label: "progress", icon: ChartNoAxesColumn },
    { id: "sources", label: "sources", icon: Library },
  ];

export default function DashboardApp() {
  const [screen, setScreen] = useState<Screen>("home");
  const [language, setLanguage] = useState<Language>("en");
  const [name, setName] = useState("Learner");
  const [query, setQuery] = useState("");
  const [message, setMessage] = useState("");
  const t = copy[language];

  useEffect(() => {
    const recommended: Language = navigator.language
      .toLowerCase()
      .startsWith("hi")
      ? "hi"
      : "en";
    try {
      const saved = localStorage.getItem("3sem-state");
      if (saved) {
        const data = JSON.parse(saved);
        setName(data.name ?? "Learner");
        setLanguage(data.language ?? recommended);
      } else {
        setLanguage(recommended);
      }
    } catch {
      setLanguage(recommended);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(
        "3sem-state",
        JSON.stringify({ name, language }),
      );
    } catch {
      /* Local storage may be unavailable; the demo still works in-memory. */
    }
  }, [name, language]);

  const filteredCourses = useMemo(
    () =>
      courses.filter((course) =>
        `${course.title} ${course.code}`
          .toLowerCase()
          .includes(query.toLowerCase()),
      ),
    [query],
  );

  const nav = (
    <nav className="nav-list" aria-label="Main navigation">
      {navItems.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          className={`nav-link ${screen === id ? "active" : ""}`}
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
        <a className="brand" href={sitePath("/dashboard/")} aria-label="3rd-sem home">
          <img
            className="brand-logo"
            src={`${basePath}/brand-logo.svg`}
            alt="3rd-sem"
            width={178}
            height={46}
          />
        </a>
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
          <a className="mobile-brand" href={sitePath("/dashboard/")}>
            <img
              className="mobile-brand-mark"
              src={`${basePath}/icon.svg`}
              alt=""
              width={30}
              height={30}
            />
            <span>3rd-sem</span>
          </a>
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
            <a
              className="avatar avatar-button"
              href={sitePath("/dashboard/")}
              aria-label={t.profile}
              onClick={() => setScreen("profile")}
            >
              {name.slice(0, 1).toUpperCase()}
            </a>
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
            <HomeScreen
              t={t}
              name={name}
              query={query}
              setQuery={setQuery}
              onCourse={() => setScreen("courses")}
              onNavigate={setScreen}
            />
          )}
          {screen === "courses" && (
            <CoursesScreen
              t={t}
              courses={filteredCourses}
              query={query}
              setQuery={setQuery}
            />
          )}
          {screen === "upload" && (
            <PlannedScreen
              eyebrow="YOUR MATERIALS, YOUR SPACE"
              title={t.upload}
              message="Upload a syllabus PDF to build a learning space. The PDF outline reader lives on the public home; open it to parse and review your syllabus in this browser."
              linkHref={sitePath("/") + "#pdf-reader"}
              linkLabel="Open the PDF reader"
            />
          )}
          {screen === "review" && (
            <PlannedScreen
              eyebrow="MEMORY PRACTICE"
              title={t.due}
              message="Spaced review starts after source material and flashcards are approved by a subject expert. No generated cards are included in this build."
              linkHref={sitePath("/about/sources-and-review/")}
              linkLabel="See the review checklist"
            />
          )}
          {screen === "progress" && (
            <PlannedScreen
              eyebrow="YOUR LEARNING, MADE VISIBLE"
              title="Progress that points to what's next"
              message="Progress is not measured yet. It will begin only after reviewed course materials and learner practice are available — no mystery AI score."
            />
          )}
          {screen === "sources" && (
            <PlannedScreen
              eyebrow="OPEN THE ORIGINAL · CHECK RIGHTS BEFORE REUSE"
              title="Sources & attributions"
              message="A public discovery directory of starting-point sources — not a blanket license to copy or adapt linked material."
              linkHref={sitePath("/about/sources-and-review/")}
              linkLabel="Open the source directory"
            />
          )}
          {screen === "profile" && (
            <ProfileScreen
              t={t}
              name={name}
              setName={setName}
              language={language}
              setLanguage={setLanguage}
            />
          )}
        </div>

        <div className="mobile-bottom">{nav}</div>
      </main>
    </div>
  );
}

function HomeScreen({
  t,
  name,
  query,
  setQuery,
  onCourse,
  onNavigate,
}: {
  t: typeof copy.en;
  name: string;
  query: string;
  setQuery: (value: string) => void;
  onCourse: () => void;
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
    <div>
      <div className="welcome-row">
        <div>
          <p className="eyebrow">{dayLabel} · MECHANICAL SEMESTER III</p>
          <h1>
            {t.hello}
            {name !== "Learner" ? `, ${name}` : ""}{" "}
            <span className="wave">
              <Sparkles size={18} aria-hidden="true" />
            </span>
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
                <span className="tiny-dot" /> LIVE PILOT · OUTLINE ONLY
              </span>
              <h2>Mechanical · Semester III</h2>
              <p>Bihar SBTE · 2024–25 syllabus</p>
              <h3>9 course maps · unit headings</h3>
              <p>
                This is a syllabus map, not a set of lessons. Topic content is not
                published until it has a source and human review.
              </p>
              <a className="button button-light" href={pilotCatalogPath}>
                Open the course map <ChevronRight size={17} />
              </a>
            </div>
            <div className="continue-art" aria-hidden="true">
              <span className="orbit orbit-one" />
              <span className="orbit orbit-two" />
              <span className="learning-mark-art">
                <span />
                <span />
                <span />
              </span>
            </div>
          </article>

          <section className="section-block">
            <div className="section-heading">
              <div>
                <p className="eyebrow">PLANNED LEARNING FLOW</p>
                <h2>{t.path}</h2>
              </div>
            </div>
            <div className="path-card">
              <PathStep
                icon={<BookOpen />}
                label={t.learn}
                detail="Planned · no lessons published"
              />
              <span className="path-connector" />
              <PathStep
                icon={<RotateCcw />}
                label={t.recall}
                detail="Planned · no cards published"
              />
              <span className="path-connector" />
              <PathStep
                icon={<Target />}
                label={t.practice}
                detail="Planned · no questions published"
              />
            </div>
          </section>

          <section className="section-block">
            <div className="section-heading">
              <div>
                <p className="eyebrow">LIVE PILOT · SOURCE-LINKED OUTLINES</p>
                <h2>{t.allCourses}</h2>
              </div>
              <button className="text-button" onClick={onCourse}>
                {t.viewAll} <ChevronRight size={15} />
              </button>
            </div>
            <div className="course-grid">
              {courses.slice(0, 4).map((course) => (
                <CourseCard
                  key={course.id}
                  course={course}
                  href={coursePath(course)}
                />
              ))}
            </div>
          </section>
        </section>

        <aside className="right-column">
          <article className="focus-card">
            <div className="section-heading">
              <div>
                <p className="eyebrow">REVIEW QUEUE · EMPTY</p>
                <h3>No reviewed cards yet</h3>
              </div>
              <span className="focus-icon">
                <RotateCcw size={18} />
              </span>
            </div>
            <p className="micro-copy">
              There are no reviewed cards to study yet. Next: open the course map
              and check the syllabus source while lesson material is being
              reviewed.
            </p>
            <button className="button button-outline" disabled>
              No cards published
            </button>
          </article>

          <article className="exam-card">
            <span className="exam-icon">
              <FileText size={18} />
            </span>
            <div>
              <b>Practice questions · empty</b>
              <p>No verified questions are available yet. Check the course outline next.</p>
            </div>
            <button
              className="round-arrow"
              onClick={() => onNavigate("courses")}
              aria-label={t.exam}
            >
              <ChevronRight size={17} />
            </button>
          </article>

          <div className="privacy-note">
            <ShieldCheck size={15} />
            <span>
              PDF text is read in this browser for outline review; it is not saved
              as lesson content.
            </span>
          </div>
        </aside>
      </div>
    </div>
  );
}

function CoursesScreen({
  t,
  courses: list,
  query,
  setQuery,
}: {
  t: typeof copy.en;
  courses: Course[];
  query: string;
  setQuery: (value: string) => void;
}) {
  return (
    <div>
      <div className="page-title">
        <div>
          <p className="eyebrow">YOUR LEARNING LIBRARY</p>
          <h1>{t.allCourses}</h1>
          <p className="subheading">
            A clear map of what your semester asks you to learn.
          </p>
        </div>
        <span className="pill-count">{list.length} courses</span>
      </div>
      {query && (
        <p className="result-note">Showing results for “{query}”</p>
      )}
      <div className="catalog-grid">
        {list.map((course) => (
          <CourseCard
            key={course.id}
            course={course}
            href={coursePath(course)}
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
    </div>
  );
}

function PathStep({
  icon,
  label,
  detail,
}: {
  icon: React.ReactNode;
  label: string;
  detail: string;
}) {
  return (
    <div className="path-step">
      <span className="path-icon">{icon}</span>
      <b>{label}</b>
      <small>{detail}</small>
    </div>
  );
}

function CourseCard({
  course,
  href,
}: {
  course: Course;
  href: string;
}) {
  return (
    <a className="course-card" href={href}>
      <span className={`course-symbol ${course.tone}`}>
        <CourseIcon name={course.icon} size={20} />
      </span>
      <span className="course-card-top">
        <small>{course.code}</small>
        <span className="course-progress">Outline</span>
      </span>
      <b>{course.short}</b>
      <small>
        {course.units.length
          ? `${course.units.length} ${t_unit(course.units.length)}`
          : "Activity-based"}{" "}
        <span>·</span> {course.assessment}
      </small>
    </a>
  );
}

function t_unit(count: number) {
  return count === 1 ? "unit" : "units";
}

function PlannedScreen({
  eyebrow,
  title,
  message,
  linkHref,
  linkLabel,
}: {
  eyebrow: string;
  title: string;
  message: string;
  linkHref?: string;
  linkLabel?: string;
}) {
  return (
    <div>
      <div className="page-title">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p className="subheading">{message}</p>
        </div>
      </div>
      {linkHref && (
        <a className="button button-primary" href={linkHref}>
          {linkLabel} <ChevronRight size={17} />
        </a>
      )}
      <div className="source-banner">
        <ShieldCheck size={19} />
        <span>
          This area is part of the learner app. It opens only after the matching
          content and review gates are ready; nothing here is auto-generated.
        </span>
      </div>
    </div>
  );
}

function ProfileScreen({
  t,
  name,
  setName,
  language,
  setLanguage,
}: {
  t: typeof copy.en;
  name: string;
  setName: (value: string) => void;
  language: Language;
  setLanguage: (value: Language) => void;
}) {
  const recommended: Language = navigator.language
    .toLowerCase()
    .startsWith("hi")
    ? "hi"
    : "en";
  return (
    <div>
      <div className="page-title">
        <div>
          <p className="eyebrow">YOUR SPACE, YOUR WAY</p>
          <h1>{t.profile}</h1>
          <p className="subheading">
            Set up a learning experience that feels comfortable to you.
          </p>
        </div>
      </div>
      <div className="profile-layout">
        <section className="profile-panel">
          <div className="profile-header">
            <span className="avatar avatar-large">
              {name.slice(0, 1).toUpperCase()}
            </span>
            <div>
              <p className="eyebrow">LEARNER</p>
              <h2>{name}</h2>
              <small>Semester III · learner</small>
            </div>
          </div>
          <label className="field-label">
            Display name
            <input value={name} onChange={(event) => setName(event.target.value)} />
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
          Private by design: this prototype doesn&apos;t sign you in or upload
          your PDFs to cloud storage. Supabase auth and synced accounts need
          project credentials before launch.
        </span>
      </div>
    </div>
  );
}
