"use client";

import { useEffect, useMemo, useState } from "react";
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
  GraduationCap,
  School,
  Video,
  Play,
  CheckCircle2,
} from "lucide-react";
import { copy, type Language } from "@/lib/i18n";
import { courses, type Course } from "@/lib/syllabus";
import { learningReferences } from "@/lib/references";
import { parsePdf } from "@/lib/parse-pdf";
import { PublicFooter, PublicHeader } from "@/components/public-shell";
import { CourseIcon } from "@/components/course-icon";
import { StudentsGroup, DoodleFlask, DoodleNotes } from "@/components/illustrations";
import { coursePath, sitePath } from "@/lib/site-path";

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
  | "profile"
  | "video";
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
        onSources={() =>
          window.location.assign(`${basePath}/about/sources-and-review/`)
        }
        onUpload={() => setScreen("upload")}
        onVideo={() => setScreen("video")}
      />
    );
  }
  if (screen === "video") {
    return (
      <div className="public-page">
        <a className="skip-link" href="#video-builder">
          Skip to lesson builder
        </a>
        <PublicHeader />
        <VideoLessonPage onBack={() => setScreen("landing")} />
        <PublicFooter />
      </div>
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
  onSources,
  onUpload,
  onVideo,
}: {
  onSources: () => void;
  onUpload: () => void;
  onVideo: () => void;
}) {
  const [pathSearch, setPathSearch] = useState("");
  const learningPaths = [
    {
      icon: <School size={21} />,
      label: "School · Class 8–12 · Boards",
      title: "School boards · Classes 8–12",
      detail: "Apne class aur board ke hisaab se padhai ka raasta dhoondhein.",
      status: "Planned",
      tone: "school",
      keywords: "school class eighth ninth tenth eleventh twelfth 8 9 10 11 12 board cbse bihar board icse state board कक्षा आठ नौ दस ग्यारह बारह बिहार बोर्ड सीबीएसई राज्य बोर्ड",
    },
    {
      icon: <Target size={21} />,
      label: "JEE · Main & Advanced",
      title: "JEE Main & Advanced",
      detail: "Physics, Chemistry aur Maths ko topic ke hisaab se revise karein.",
      status: "Planned",
      tone: "jee",
      keywords: "jee jee main jee advanced engineering entrance physics chemistry mathematics iit जेईई मुख्य एडवांस्ड भौतिकी रसायन गणित",
    },
    {
      icon: <GraduationCap size={21} />,
      label: "NEET · UG",
      title: "NEET UG",
      detail: "Biology, Physics aur Chemistry ki revision ko syllabus se jodein.",
      status: "Planned",
      tone: "neet",
      keywords: "neet neet ug medical entrance biology physics chemistry नीट जीवविज्ञान भौतिकी रसायन चिकित्सा प्रवेश",
    },
    {
      icon: <Library size={21} />,
      label: "Diploma · Polytechnic",
      title: "Mechanical · Semester III",
      detail: "Unit headings se apne diploma syllabus ka raasta dekhein.",
      status: "Live · 9 maps",
      tone: "diploma",
      keywords: "diploma polytechnic sbte mechanical semester course engineering डिप्लोमा पॉलिटेक्निक मैकेनिकल यांत्रिक",
    },
    {
      icon: <Video size={21} />,
      label: "Apna video · Apna syllabus",
      title: "Video lesson ka local demo",
      detail: "Apni recording ko apne likhe lesson note ke saath preview karein.",
      status: "Local demo",
      tone: "video-path",
      keywords: "video upload lesson teacher student create syllabus record share वीडियो पाठ अपलोड शिक्षक विद्यार्थी",
    },
  ];
  const visiblePaths = learningPaths.filter((path) =>
    `${path.label} ${path.title} ${path.detail} ${path.keywords}`
      .toLowerCase()
      .includes(pathSearch.trim().toLowerCase()),
  );

  return (
    <main className="landing-page broad-home" lang="hi-Latn">
      <a className="skip-link" href="#landing-main">
        Skip to content
      </a>
      <PublicHeader showPrimaryCta={false} />

      <div id="landing-main">
        <section className="sx-hero" aria-labelledby="broad-hero-title">
          <div className="sx-hero-grid">
            <div className="sx-hero-copy">
              <p className="sx-kicker">
                <b>CLASS 8–12 · JEE · NEET · DIPLOMA</b> · INDIA
              </p>
              <h1 id="broad-hero-title" className="sx-display">
                Padho. Seekho.
                <br />
                <span className="sx-hl">Aage badho.</span>
              </h1>
              <p className="sx-lede" style={{ fontSize: 17 }}>
                Apne syllabus se shuru karein. Abhi Bihar SBTE Mechanical
                Semester III ke 9 unit maps live hain; School, JEE aur NEET ke
                tracks ka structure ready hai.
              </p>
              <div className="sx-hero-actions">
                <a className="sx-btn sx-btn--ink" href={sitePath("/learn/")}>
                  Apna track chunein <ChevronRight size={17} />
                </a>
                <a className="sx-btn" href={sitePath("/dashboard/")}>
                  Dashboard dekhein
                </a>
              </div>
              <div className="sx-hero-facts">
                <span className="sx-pill sx-pill--live">9 maps live</span>
                <span className="sx-pill sx-pill--planned">
                  3 tracks planned
                </span>
                <span className="sx-pill sx-pill--demo">
                  No AI content
                </span>
              </div>
              <p className="broad-availability" style={{ marginTop: 16 }}>
                Independent project, not the official board website. Sources aur
                review status har page par likha hai.
              </p>
            </div>
            <div className="sx-hero-art">
              <figure className="sx-hero-figure sx-card">
                <img
                  src={sitePath("/images/user-hero-reference.jpg")}
                  alt="Cutaway illustration of a wrist-worn LCD projector and its internal components"
                  width="735"
                  height="547"
                  fetchPriority="high"
                />
              </figure>
              <div className="sx-hero-bubble sx-bubble">
                <p className="sx-hand">
                  “Roz 20 minute — unit heading se shuru, phir quiz.”
                </p>
              </div>
              <span className="sx-hero-star" aria-hidden>
                ✳
              </span>
              <StudentsGroup className="sx-hero-people" title="Students learning together" />
            </div>
          </div>
          <div className="sx-marquee" aria-label="Study areas">
            <span>Class 8–12 &amp; Boards</span>
            <i>✳</i>
            <span>JEE Main &amp; Advanced</span>
            <i>✳</i>
            <span>NEET UG</span>
            <i>✳</i>
            <span>Diploma Polytechnic</span>
            <i>✳</i>
            <span>Student video lessons</span>
          </div>
        </section>

        <section
          className="broad-paths"
          id="learning-paths"
          aria-labelledby="paths-title"
        >
          <div className="broad-section-heading paths-heading">
            <div>
              <p className="broad-eyebrow">School se Diploma tak</p>
              <h2 id="paths-title">Apni class ya exam chunein</h2>
            </div>
            <label className="path-search">
              <Search size={17} aria-hidden="true" />
              <input
                value={pathSearch}
                onChange={(event) => setPathSearch(event.target.value)}
                placeholder="Try Class 10, Bihar Board, JEE…"
                aria-label="Search by class, board, exam or course"
              />
            </label>
          </div>
          <div className="broad-path-grid">
            {visiblePaths.map((path) => (
              <article
                className={`broad-path-card ${path.tone}`}
                key={path.tone}
              >
                <div className="broad-path-card-top">
                  <span className="broad-path-icon">{path.icon}</span>
                  <span className="broad-status">{path.status}</span>
                </div>
                <p className="broad-path-label">{path.label}</p>
                <h3>{path.title}</h3>
                <p className="broad-path-detail">{path.detail}</p>
                {path.tone === "diploma" ? (
                  <a className="broad-path-link" href={sitePath("/paths/diploma/bihar-sbte/mechanical/semester-iii/")}>
                    Maps dekhein <ChevronRight size={16} />
                  </a>
                ) : path.tone === "video-path" ? (
                  <button className="broad-path-link" onClick={onVideo}>
                    Video se shuruaat karein <ChevronRight size={16} />
                  </button>
                ) : (
                  <span className="broad-path-muted">
                    Is path ka content abhi live nahi
                  </span>
                )}
              </article>
            ))}
            {visiblePaths.length === 0 && (
              <p className="path-no-results" role="status">
                No matching path. Try a class, board, JEE, NEET or Diploma.
              </p>
            )}
          </div>
          <p className="path-keyword-note">
            Search includes Class 8–12, CBSE, Bihar Board, ICSE, JEE Main/Advanced,
            NEET UG, Diploma and video lessons.
          </p>
        </section>

        <section
          className="broad-tool-section"
          id="pdf-reader"
          aria-labelledby="tool-title"
        >
          <div className="broad-tool-steps" aria-label="What the PDF checker does">
            <p className="broad-tool-steps-title"><FileText size={20} /> What you get</p>
            <ol>
              <li><b>1</b><span>PDF text read in this browser</span></li>
              <li><b>2</b><span>Extracted headings shown for review</span></li>
              <li><b>3</b><span>You compare the outline with the original</span></li>
            </ol>
          </div>
          <div className="broad-tool-copy">
              <p className="broad-eyebrow">Syllabus PDF · browser mein check karein</p>
              <h2 id="tool-title">PDF ka outline dekhein, phir original se milayein.</h2>
              <p>
                PDF ka text aur headings isi browser mein padhein. Outline ko
                original file se milayein; yeh lesson ya personalised plan nahi banata.
              </p>
              <button className="broad-text-action" onClick={onUpload}>
                PDF checker kholein <ChevronRight size={16} />
              </button>
              <a className="broad-privacy-link" href={sitePath("/privacy/")}>
                Browser-local data ke baare mein <ChevronRight size={14} />
              </a>
          </div>
        </section>

        <section className="broad-pilot" aria-labelledby="pilot-title">
          <div className="broad-pilot-copy">
              <p className="broad-eyebrow">Live course maps · Diploma Mechanical</p>
              <h2 id="pilot-title">Mechanical Semester III ke 9 maps.</h2>
              <p>
                Bihar SBTE syllabus portal ka source link diya hai. Yeh unit maps
                hain, full lessons nahi; PDF ke saath har map ka verification abhi
                record nahi hua hai.
              </p>
              <a className="broad-path-link" href={sitePath("/paths/diploma/bihar-sbte/mechanical/semester-iii/")}>
                Maps dekhein <ChevronRight size={16} />
              </a>
          </div>
          <div className="broad-pilot-mark" aria-hidden="true">
            <Library size={38} />
            <span>9</span>
          </div>
        </section>

        <section
          className="broad-how"
          id="how-it-works"
          aria-labelledby="how-title"
        >
          <div className="broad-section-heading">
            <div>
              <p className="broad-eyebrow">How it works</p>
              <h2 id="how-title">Padhai ke agle kadam</h2>
            </div>
            <button className="broad-inline-link" onClick={onSources}>
              Source aur review ka tareeka <ChevronRight size={16} />
            </button>
          </div>
          <div className="broad-principles">
            <article>
              <span>01</span>
              <h3>Live aur planned alag</h3>
              <p>Live map aur planned path alag dikhte hain, taaki aap jaan sakein ki abhi kya khol sakte hain.</p>
            </article>
            <article>
              <span>02</span>
              <h3>Source PDF se milayein</h3>
              <p>Official syllabus links diye hain. Map-by-map PDF check ko hum sign-off ke baad hi verified kahenge.</p>
            </article>
            <article>
              <span>03</span>
              <h3>Expert review</h3>
              <p>Abhi kisi lesson ka expert sign-off record nahi hai. Review hone tak lesson ko reviewed nahi kahenge.</p>
            </article>
          </div>
        </section>
      </div>

      <PublicFooter />
    </main>
  );
}

function VideoLessonPage({ onBack }: { onBack: () => void }) {
  const [file, setFile] = useState<File | null>(null);
  const [videoUrl, setVideoUrl] = useState("");
  const [path, setPath] = useState("School · Class 10");
  const [subject, setSubject] = useState("");
  const [lessonTitle, setLessonTitle] = useState("");
  const [language, setLanguage] = useState("Hindi");
  const [summary, setSummary] = useState("");
  const [rightsConfirmed, setRightsConfirmed] = useState(false);
  const [prepared, setPrepared] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!file) {
      setVideoUrl("");
      return;
    }
    const url = URL.createObjectURL(file);
    setVideoUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const handleFile = (candidate?: File) => {
    setError("");
    setPrepared(false);
    if (!candidate) {
      setFile(null);
      return;
    }
    if (!candidate.type.startsWith("video/")) {
      setError("Please choose a video file.");
      setFile(null);
      return;
    }
    if (candidate.size > 500 * 1024 * 1024) {
      setError("Demo limit is 500 MB. Choose a smaller video for local preview.");
      setFile(null);
      return;
    }
    setFile(candidate);
  };

  const prepareDraft = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!file || !subject.trim() || !lessonTitle.trim() || !summary.trim() || !rightsConfirmed) {
      setError("Add the video, path/subject, lesson title, a short lesson explanation and rights confirmation.");
      return;
    }
    setError("");
    setPrepared(true);
  };

  return (
    <main className="video-builder-page" id="video-builder">
      <button className="video-back" onClick={onBack}>
        <ArrowLeft size={16} /> Back to all learning paths
      </button>
      <header className="video-builder-heading">
        <p className="public-eyebrow">STUDENT &amp; TEACHER CONTRIBUTION · LOCAL DEMO</p>
        <h1>Apne video se lesson ka pehla draft banayein.</h1>
        <p>Apna syllabus path, topic aur video chunein. Pehle version mein video aapke device par hi preview hoga; public ya cloud par upload nahi hoga.</p>
      </header>
      <div className="video-builder-grid">
        <form className="video-builder-form" onSubmit={prepareDraft}>
          <label>
            <span>Learning path</span>
            <select value={path} onChange={(event) => setPath(event.target.value)}>
              <option>School · Class 8</option>
              <option>School · Class 9</option>
              <option>School · Class 10</option>
              <option>School · Class 11</option>
              <option>School · Class 12</option>
              <option>JEE Main / Advanced</option>
              <option>NEET UG</option>
              <option>Diploma / Polytechnic</option>
              <option>Other syllabus</option>
            </select>
          </label>
          <div className="video-form-row">
            <label>
              <span>Board / exam / subject</span>
              <input value={subject} onChange={(event) => setSubject(event.target.value)} placeholder="e.g. Bihar Board · Physics" required />
            </label>
            <label>
              <span>Lesson language</span>
              <select value={language} onChange={(event) => setLanguage(event.target.value)}>
                <option>Hindi</option><option>Hinglish</option><option>English</option><option>Other</option>
              </select>
            </label>
          </div>
          <label>
            <span>Lesson title</span>
            <input value={lessonTitle} onChange={(event) => setLessonTitle(event.target.value)} placeholder="e.g. Light — reflection basics" required />
          </label>
          <label>
            <span>What does this lesson explain?</span>
            <textarea value={summary} onChange={(event) => setSummary(event.target.value)} placeholder="Write 2–4 lines in your own words. This becomes the editable lesson description; it is not auto-generated." rows={4} required />
          </label>
          <label className="video-file-drop">
            <Video size={25} />
            <strong>{file ? file.name : "Choose your lesson video"}</strong>
            <small>MP4, WebM or other browser-playable video · up to 500 MB for local preview</small>
            <input type="file" accept="video/*" onChange={(event) => handleFile(event.target.files?.[0])} />
          </label>
          <label className="video-rights-check">
            <input type="checkbox" checked={rightsConfirmed} onChange={(event) => setRightsConfirmed(event.target.checked)} />
            <span>I created this recording or have permission to use it. I have consent for any identifiable learner shown or heard in it.</span>
          </label>
          {error && <p className="video-form-error" role="alert">{error}</p>}
          <button className="broad-button-primary video-submit" type="submit">
            Prepare editable lesson draft <ChevronRight size={17} />
          </button>
          <p className="video-privacy-note"><ShieldCheck size={15} /> This prototype does not send the selected file to a server or save it after you leave.</p>
        </form>
        <aside className="video-preview-panel">
          <p className="public-eyebrow">PREVIEW &amp; REVIEW STATUS</p>
          {videoUrl ? (
            <video controls preload="metadata" src={videoUrl} aria-label="Local video preview" />
          ) : (
            <div className="video-preview-empty"><Play size={29} /><span>Your video preview will appear here</span></div>
          )}
          <div className="video-draft-preview">
            <span className={`video-draft-badge ${prepared ? "ready" : ""}`}>
              {prepared ? <><CheckCircle2 size={13} /> Local draft ready</> : "Not submitted"}
            </span>
            <h2>{lessonTitle || "Your lesson title"}</h2>
            <p>{path}{subject ? ` · ${subject}` : " · subject not set"} · {language}</p>
            <p>{summary || "Your original lesson description will show here."}</p>
            {prepared && <small>Next in a full release: captions, syllabus-topic mapping, human subject review and a clear publish/feedback history.</small>}
          </div>
        </aside>
      </div>
      <p className="video-demo-disclaimer">Demo only: this creates a temporary in-browser preview and editable text draft. It does not upload, transcribe, publish or retain the video. A secure upload, moderation, captions and reviewer workflow require backend work and consent controls before launch.</p>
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
    <div className="dashboard-home">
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
              <button
                className="button button-light"
                onClick={() => onNavigate("courses")}
              >
                Open the course map <ChevronRight size={17} />
              </button>
            </div>
            <dl className="dashboard-evidence">
              <div><dt>Scope</dt><dd>Mechanical · Semester III</dd></div>
              <div><dt>Evidence</dt><dd>Bihar SBTE syllabus · 2024–25</dd></div>
              <div><dt>Next step</dt><dd>Open a course map and check its source link</dd></div>
            </dl>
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
                icon={<BrainIcon />}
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
                <p className="eyebrow">REVIEW QUEUE · EMPTY</p>
                <h3>No reviewed cards yet</h3>
              </div>
              <span className="focus-icon">
                <RotateCcw size={18} />
              </span>
            </div>
            <p className="micro-copy">
              There are no reviewed cards to study yet. Next: open the course map
              and check the syllabus source while lesson material is being reviewed.
            </p>
            <button className="button button-outline" disabled>
              No cards published
            </button>
          </article>
          <article className="exam-card">
            <span className="exam-icon">
              <ClipboardIcon />
            </span>
            <div>
              <b>Practice questions · empty</b>
              <p>No verified questions are available yet. Check the course outline next.</p>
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
              PDF text is read in this browser for outline review; it is not saved as lesson content.
            </span>
          </div>
        </aside>
      </div>
    </div>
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
          <CourseIcon name={course.icon} size={25} />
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
            <span className="aside-illustration">
              <Sparkles size={19} aria-hidden="true" />
            </span>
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
                <CourseIcon name={course.icon} size={20} />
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
