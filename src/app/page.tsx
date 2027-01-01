"use client";
import { useState, useEffect, useCallback, useRef } from "react";
import { useStore } from "@/lib/useStore";
import { AppData, Subject, Goal } from "@/lib/data";

/* ================= HELPERS ================= */
const uid = () => Math.random().toString(36).slice(2, 10);
const pct = (p: number, t: number) => t > 0 ? Math.round((p / t) * 100) : 0;

const totalAttended = (d: AppData) => d.subjects.reduce((a, s) => a + s.attendance.present, 0);
const totalClasses = (d: AppData) => d.subjects.reduce((a, s) => a + s.attendance.total, 0);
const overallAtt = (d: AppData) => pct(totalAttended(d), totalClasses(d));
const jeeDone = (d: AppData) => d.jeeChecklist.filter(j => j.done).length;
const jeeTotal = (d: AppData) => d.jeeChecklist.length;

/* ================= MODAL ================= */
function Modal({ open, onClose, children }: { open: boolean; onClose: () => void; children: React.ReactNode }) {
  if (!open) return null;
  return <div className="modal-overlay" onClick={onClose}><div className="modal-box" onClick={e => e.stopPropagation()}>{children}</div></div>;
}

/* ================= BARCODE ================= */
function Barcode() {
  const bars = Array.from({ length: 30 }, () => Math.random() > 0.3 ? 2 : 1);
  return (
    <div className="barcode">
      {bars.map((w, i) => <span key={i} style={{ width: w }} />)}
    </div>
  );
}

/* ================= MAIN APP ================= */
export default function Page() {
  const { data, update } = useStore();
  const [spread, setSpread] = useState(0);
  const [editModal, setEditModal] = useState<string | null>(null);
  const touchStart = useRef(0);

  const totalSpreads = 10;
  const next = useCallback(() => setSpread(s => Math.min(s + 1, totalSpreads - 1)), []);
  const prev = useCallback(() => setSpread(s => Math.max(s - 1, 0)), []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [next, prev]);

  const handleTouchStart = (e: React.TouchEvent) => { touchStart.current = e.touches[0].clientX; };
  const handleTouchEnd = (e: React.TouchEvent) => {
    const diff = touchStart.current - e.changedTouches[0].clientX;
    if (diff > 50) next();
    if (diff < -50) prev();
  };

  if (!data) return null;

  return (
    <>
      <div className="mat" />
      <div className="ruler ruler-top" />
      <div className="ruler ruler-bottom" />
      <div className="ruler ruler-left" />
      <div className="ruler ruler-right" />

      <div className="app" onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
        <div className="book-stage">
          {spread === 0 ? <CoverSpread data={data} /> : (
            <div className="book">
              <div className={`spread ${spread === 1 ? "active" : ""}`}>
                <YearStamped data={data} />
              </div>
              <div className={`spread ${spread === 2 ? "active" : ""}`}>
                <WhatYouStudied data={data} />
              </div>
              <div className={`spread ${spread === 3 ? "active" : ""}`}>
                <TheWall data={data} />
              </div>
              <div className={`spread ${spread === 4 ? "active" : ""}`}>
                <HowYouStudied data={data} />
              </div>
              <div className={`spread ${spread === 5 ? "active" : ""}`}>
                <WhatItTook data={data} />
              </div>
              <div className={`spread ${spread === 6 ? "active" : ""}`}>
                <YourRhythm data={data} />
              </div>
              <div className={`spread ${spread === 7 ? "active" : ""}`}>
                <Achievements data={data} />
              </div>
              <div className={`spread ${spread === 8 ? "active" : ""}`}>
                <Exit2026 data={data} />
              </div>
              <div className={`spread ${spread === 9 ? "active" : ""}`}>
                <WhatsNext data={data} />
              </div>
              <div className="spine" />
            </div>
          )}
        </div>

        <button className="nav-arrow nav-prev" onClick={prev} disabled={spread === 0}>‹</button>
        <button className="nav-arrow nav-next" onClick={next} disabled={spread === totalSpreads - 1}>›</button>

        <div className="page-dots">
          {Array.from({ length: totalSpreads }, (_, i) => (
            <button key={i} className={`dot${i === spread ? " active" : ""}`} onClick={() => setSpread(i)} />
          ))}
        </div>

        <button className="edit-btn" onClick={() => setEditModal("profile")}>✏️ Edit</button>
      </div>

      <ProfileEditModal data={data} update={update} open={editModal === "profile"} onClose={() => setEditModal(null)} />
      <SubjectsEditModal data={data} update={update} open={editModal === "subjects"} onClose={() => setEditModal(null)} />
      <GoalsEditModal data={data} update={update} open={editModal === "goals"} onClose={() => setEditModal(null)} />
    </>
  );
}

/* ================= COVER ================= */
function CoverSpread({ data }: { data: AppData }) {
  return (
    <div className="cover-book">
      <div className="top-labels"><span>AI Studio</span><span>2026</span></div>
      <h1>BUILDER<br />PASSPORT</h1>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(8,1fr)", gap: 2, maxWidth: 160 }}>
        {Array.from({ length: 64 }, (_, i) => {
          const row = Math.floor(i / 8), col = i % 8;
          const isDot = (row >= 2 && row <= 5 && col >= 1 && col <= 6) || (row >= 1 && row <= 2 && col >= 2 && col <= 5) || (row >= 5 && row <= 6 && col >= 2 && col <= 5);
          return <div key={i} style={{ width: 12, height: 12, borderRadius: "50%", background: isDot ? "rgba(255,255,255,0.85)" : "transparent" }} />;
        })}
      </div>
      <div className="name">{data.profile.fullName}</div>
    </div>
  );
}

/* ================= SPREAD 1: YEAR STAMPED ================= */
function YearStamped({ data }: { data: AppData }) {
  const months = ["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"];
  const activeMonth = new Date().getMonth();
  return (
    <>
      <div className="page left">
        <div className="eyebrow">Your Year</div>
        <div style={{ padding: 16, borderRadius: 12, background: "rgba(58,74,107,0.08)", marginBottom: 16 }}>
          <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 1, color: "#888", marginBottom: 4 }}>DAYS IN STUDY</div>
          <div className="big-num sm" style={{ fontSize: 56 }}>120</div>
        </div>
        <div style={{ padding: 16, borderRadius: 12, background: "rgba(58,74,107,0.08)" }}>
          <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 1, color: "#888", marginBottom: 4 }}>SUBJECTS</div>
          <div className="big-num xs">{data.subjects.length}</div>
        </div>
        <div style={{ marginTop: 20 }}>
          <div className="big-num" style={{ fontSize: 32, letterSpacing: -1, color: "var(--book)" }}>{data.profile.fullName.toUpperCase()}</div>
          <p className="section-desc mt-8" style={{ fontSize: 11 }}>
            {data.profile.department} · {data.profile.semester}<br />
            {data.profile.collegeName}
          </p>
        </div>
      </div>
      <div className="page right">
        <div className="tab">Greetings from</div>
        <div className="section-title">Your Year,<br />Stamped</div>
        <p className="section-desc">You started in {data.profile.admissionYear} and built on 120 days. Your busiest month was October.</p>
        <div className="calendar-grid">
          {months.map((m, i) => (
            <div key={m} className={`cal-month${i === activeMonth ? " active" : ""}`}>
              <span className="mname">{m}</span>
              <span className="mdays">{i === activeMonth ? "NOW" : "—"}</span>
            </div>
          ))}
        </div>
        <p className="section-desc mt-16" style={{ fontSize: 12 }}>You showed up every month since {data.profile.admissionYear}.</p>
        <div className="hello-sticker" style={{ bottom: 30, right: 20 }}>
          <div className="hello-small">HELLO</div>
          {data.profile.fullName.split(" ")[0].toUpperCase()}
        </div>
        <Barcode />
      </div>
    </>
  );
}

/* ================= SPREAD 2: WHAT YOU STUDIED ================= */
function WhatYouStudied({ data }: { data: AppData }) {
  const subIcons = ["📐", "⚙️", "🔥", "🏭", "🔧", "📊"];
  return (
    <>
      <div className="page coral">
        <div className="eyebrow">What You Studied</div>
        <div className="big-num">{data.subjects.length}</div>
        <div className="label-text">subjects studied.</div>
        <div className="divider" style={{ background: "rgba(0,0,0,0.15)" }} />
        <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 16 }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}><span>Core Engineering</span><span style={{ fontWeight: 700 }}>4</span></div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}><span>Mathematics</span><span style={{ fontWeight: 700 }}>1</span></div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}><span>Management</span><span style={{ fontWeight: 700 }}>1</span></div>
        </div>
        <div className="stamp" style={{ border: "3px solid rgba(0,0,0,0.3)", color: "rgba(0,0,0,0.3)", bottom: 30, right: 20, width: 70, height: 70, fontSize: 9 }}>SBTE<br />BIHAR</div>
        <Barcode />
      </div>
      <div className="page right">
        <div className="section-title">The<br />Syllabus</div>
        <p className="section-desc mb-12" style={{ fontSize: 12 }}>Your 4th semester at {data.profile.collegeName}.</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          {data.subjects.map((s, i) => (
            <div key={s.id} style={{ display: "flex", alignItems: "center", gap: 10, padding: 8, borderRadius: 8, background: "rgba(0,0,0,0.04)" }}>
              <div style={{ fontSize: 18 }}>{subIcons[i] || "📚"}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 12, fontWeight: 600, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{s.name}</div>
                <div style={{ fontSize: 10, color: "#888" }}>{s.code}</div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 16, padding: 10, borderRadius: 8, background: "rgba(58,74,107,0.08)" }}>
          <div style={{ fontSize: 10, fontWeight: 700, color: "var(--book)", letterSpacing: 1 }}>SESSION</div>
          <div style={{ fontSize: 14, fontWeight: 800 }}>{data.profile.session}</div>
        </div>
      </div>
    </>
  );
}

/* ================= SPREAD 3: THE WALL ================= */
function TheWall({ data: _d }: { data: AppData }) {
  const cells = Array.from({ length: 364 }, (_, i) => {
    const r = Math.random();
    if (r > 0.7) return 4; if (r > 0.5) return 3; if (r > 0.3) return 2; if (r > 0.15) return 1; return 0;
  });
  void _d;
  return (
    <>
      <div className="page coral">
        <div className="eyebrow">What You Built</div>
        <div className="big-num">365</div>
        <div className="label-text">days in a year.</div>
        <div className="divider" style={{ background: "rgba(0,0,0,0.15)" }} />
        <div className="section-title" style={{ fontSize: 22, marginTop: 16 }}>THE WALL</div>
        <p className="section-desc" style={{ fontSize: 12 }}>Every square is a day of your year.</p>
        <div className="stamp" style={{ border: "3px solid rgba(0,0,0,0.3)", color: "rgba(0,0,0,0.3)", bottom: 40, right: 20, width: 70, height: 70, fontSize: 8 }}>2026<br />WALL</div>
        <Barcode />
      </div>
      <div className="page dark">
        <div className="section-title" style={{ color: "#fff" }}>The<br />Wall</div>
        <p className="section-desc" style={{ color: "rgba(255,255,255,0.6)", fontSize: 12, marginBottom: 12 }}>Every square is a day of your year.</p>
        <div className="wall-grid">
          {cells.map((l, i) => <div key={i} className={`wall-cell${l > 0 ? ` l${l}` : ""}`} />)}
        </div>
        <div style={{ marginTop: 16, display: "flex", alignItems: "center", gap: 6, fontSize: 10, color: "rgba(255,255,255,0.5)" }}>
          <span>Less</span>
          {[0,1,2,3,4].map(l => <div key={l} style={{ width: 12, height: 12, borderRadius: 2, background: l === 0 ? "rgba(255,255,255,0.1)" : `rgba(255,255,255,${l * 0.25})` }} />)}
          <span>More</span>
        </div>
        <div className="exit-stamp" style={{ position: "absolute", bottom: 30, right: 20, borderColor: "rgba(255,255,255,0.3)", color: "rgba(255,255,255,0.5)" }}>OPEN ME →</div>
        <Barcode />
      </div>
    </>
  );
}

/* ================= SPREAD 4: HOW YOU STUDIED ================= */
function HowYouStudied({ data }: { data: AppData }) {
  return (
    <>
      <div className="page">
        <div className="eyebrow">How You Built It</div>
        <div className="big-num sm">{totalAttended(data)}</div>
        <div className="label-text">classes attended.</div>
        <div style={{ marginTop: 20 }}>
          <div className="big-num xs" style={{ color: "var(--blue)" }}>{overallAtt(data)}%</div>
          <div className="label-text">attendance rate.</div>
        </div>
        <div className="divider" />
        <div style={{ padding: 12, borderRadius: 10, background: "rgba(58,74,107,0.08)" }}>
          <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 1, color: "#888" }}>JEE TOPICS DONE</div>
          <div style={{ fontSize: 28, fontWeight: 900, marginTop: 4 }}>{jeeDone(data)} / {jeeTotal(data)}</div>
          <div className="progress-track mt-8">
            <div className="progress-fill" style={{ width: `${pct(jeeDone(data), jeeTotal(data))}%` }} />
          </div>
        </div>
        <Barcode />
      </div>
      <div className="page mint">
        <div className="tab">AIS Study Marathon · 2026</div>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 1, color: "var(--mat-dark)" }}>AGENT STEPS TOTAL</div>
          <div className="big-num sm" style={{ color: "var(--mat-dark)" }}>17,251</div>
          <div className="label-text" style={{ color: "var(--mat-dark)" }}>study sessions logged</div>
        </div>
        <div className="divider" style={{ background: "rgba(0,0,0,0.1)" }} />
        <div style={{ padding: 14, borderRadius: 12, background: "rgba(255,255,255,0.5)", marginBottom: 12 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: "var(--mat-dark)" }}>If each study session is a footstep...</div>
          <div style={{ fontSize: 24, fontWeight: 900, color: "var(--mat-dark)", marginTop: 8 }}>8.0 mi</div>
          <div style={{ fontSize: 11, color: "var(--mat-dark)" }}>80% of the way to a 10 mi run.</div>
          <div className="progress-track mt-8" style={{ background: "rgba(0,0,0,0.1)" }}>
            <div className="progress-fill" style={{ width: "80%", background: "var(--mat-dark)" }} />
          </div>
        </div>
        <div style={{ position: "absolute", bottom: 30, right: 20, padding: 8, background: "#fff", borderRadius: 6, fontSize: 9, fontWeight: 700, color: "var(--mat-dark)", boxShadow: "2px 3px 8px rgba(0,0,0,0.1)" }}>🏃 6.42 STEPS/MIN</div>
        <Barcode />
      </div>
    </>
  );
}

/* ================= SPREAD 5: WHAT IT TOOK ================= */
function WhatItTook({ data }: { data: AppData }) {
  const skills = [
    { name: "Thermodynamics", icon: "🔥", pct: 70 },
    { name: "Machine Design", icon: "⚙️", pct: 60 },
    { name: "Manufacturing", icon: "🏭", pct: 55 },
    { name: "Applied Math", icon: "📐", pct: 65 },
    { name: "Python", icon: "🐍", pct: 45 },
    { name: "Chinese (HSK)", icon: "🇨🇳", pct: data.chinese.progress },
  ];
  return (
    <>
      <div className="page yellow-page">
        <div className="eyebrow">What It Took</div>
        <div className="big-num">6.3M</div>
        <div className="label-text">pages of notes generated,<br />enough to fill 55 copies of<br /><em>Pride and Prejudice</em>.</div>
        <div className="divider" style={{ background: "rgba(0,0,0,0.15)", marginTop: 20 }} />
        <div style={{ fontSize: 28, fontWeight: 900 }}>1.7M</div>
        <div className="label-text">pages of thinking before<br />it answered you.</div>
        <div style={{ marginTop: 16, display: "flex", gap: 2 }}>
          {Array.from({ length: 40 }, (_, i) => <div key={i} style={{ width: 3, height: 20 + Math.random() * 20, background: "var(--ink)", borderRadius: 1 }} />)}
        </div>
        <Barcode />
      </div>
      <div className="page right">
        <div className="section-title">New skills<br />you picked up.</div>
        <p className="section-desc mb-12" style={{ fontSize: 11 }}>And when you first tried each one.</p>
        <div style={{ display: "flex", flexDirection: "column" }}>
          {skills.map((s, i) => (
            <div key={i} className="skill-row">
              <div className="skill-icon" style={{ background: "var(--blue-bg)" }}>{s.icon}</div>
              <div className="skill-name">{s.name}</div>
              <div className="skill-bar"><div className="skill-bar-fill" style={{ width: `${s.pct}%` }} /></div>
            </div>
          ))}
        </div>
        <div style={{ position: "absolute", bottom: 30, right: 20, padding: 10, background: "#fff", borderRadius: 8, fontSize: 10, fontWeight: 700, boxShadow: "2px 3px 10px rgba(0,0,0,0.15)", transform: "rotate(12deg)" }}>
          <div style={{ fontSize: 16 }}>🎓</div><div>6 SKILLS<br />TOURED</div>
        </div>
        <Barcode />
      </div>
    </>
  );
}

/* ================= SPREAD 6: YOUR RHYTHM ================= */
function YourRhythm({ data: _d }: { data: AppData }) {
  void _d;
  const days = ["MON","TUE","WED","THU","FRI","SAT","SUN"];
  const weekData = [40, 55, 45, 60, 85, 30, 20];
  return (
    <>
      <div className="page" style={{ background: "var(--blue)", color: "#fff" }}>
        <div className="eyebrow" style={{ color: "rgba(255,255,255,0.7)" }}>Your Rhythm</div>
        <div className="section-title" style={{ color: "#fff", fontSize: 24 }}>You study best on<br /><span style={{ fontSize: 32 }}>Friday</span><br />afternoons.</div>
        <div className="clock-face" style={{ borderColor: "rgba(255,255,255,0.3)", background: "transparent" }}>
          <div className="peak-ring" style={{ borderColor: "var(--yellow)" }} />
          <div className="hand" style={{ background: "var(--yellow)", transform: "translateX(-50%) rotate(120deg)" }} />
        </div>
        <div style={{ textAlign: "center", fontSize: 11, fontWeight: 700, letterSpacing: 1, color: "var(--yellow)" }}>YOUR PEAK<br />4PM–8PM</div>
        <Barcode />
      </div>
      <div className="page right">
        <div className="tab">Greetings from</div>
        <div className="section-title">Your longest streak</div>
        <div className="big-num" style={{ color: "var(--blue)", fontSize: 80 }}>14</div>
        <div className="label-text">days in a row.</div>
        <div style={{ fontSize: 11, color: "#888", marginTop: 4 }}>OCT 22 – NOV 4</div>
        <div style={{ display: "flex", gap: 3, marginTop: 12 }}>
          {Array.from({ length: 14 }, (_, i) => <div key={i} style={{ width: 18, height: 18, borderRadius: 3, background: "var(--book)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, color: "#fff" }}>✕</div>)}
          <div style={{ width: 18, height: 18, borderRadius: 3, background: "rgba(0,0,0,0.06)" }} />
          <div style={{ width: 18, height: 18, borderRadius: 3, background: "var(--book)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, color: "#fff" }}>✕</div>
        </div>
        <div className="divider" />
        <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 1, color: "#888", marginBottom: 8 }}>WHAT YOUR TYPICAL WEEK LOOKS LIKE</div>
        <div className="week-chart" style={{ height: 60 }}>
          {days.map((d, i) => <div key={d} className={`week-bar${i === 4 ? " active" : ""}`} style={{ height: `${weekData[i]}%` }}><span className="day">{d}</span></div>)}
        </div>
        <div className="hello-sticker" style={{ bottom: 20, right: 20, background: "var(--coral)", fontSize: 12 }}>
          <div className="hello-small">FRIDAY</div>AFTERNOONS
        </div>
        <Barcode />
      </div>
    </>
  );
}

/* ================= SPREAD 7: ACHIEVEMENTS ================= */
function Achievements({ data }: { data: AppData }) {
  return (
    <>
      <div className="page mint">
        <div className="eyebrow">Put in the World</div>
        <div style={{ padding: 20, borderRadius: 16, background: "rgba(0,0,0,0.8)", color: "#fff", marginBottom: 16 }}>
          <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 1, opacity: 0.6 }}>GOALS SET</div>
          <div className="big-num" style={{ color: "#fff", fontSize: 80, marginTop: 8 }}>{data.goals.length}</div>
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {data.goals.slice(0, 4).map(g => <div key={g.id} className="app-card" style={{ background: "var(--book)" }}>{g.icon}</div>)}
        </div>
        <p className="section-desc mt-16" style={{ fontSize: 12 }}>Built to share<br />with the world.</p>
        <div style={{ position: "absolute", bottom: 30, right: 20, padding: 8, background: "var(--mat)", color: "#fff", borderRadius: 8, fontSize: 9, fontWeight: 700, boxShadow: "2px 3px 8px rgba(0,0,0,0.2)" }}>
          <div style={{ fontSize: 14 }}>🏅</div>SERIAL<br />SHIPPER
        </div>
        <Barcode />
      </div>
      <div className="page dark">
        <div style={{ position: "absolute", top: 20, right: 20, padding: 8, background: "var(--book)", color: "#fff", borderRadius: 8, fontSize: 9, fontWeight: 700 }}>
          <div style={{ fontSize: 14 }}>🎓</div>SHIPPED<br />2026
        </div>
        <div className="ticket" style={{ top: 80, right: 40, transform: "rotate(8deg)" }}>
          <div>ADMIT</div><div style={{ fontSize: 14, fontWeight: 900 }}>ONE</div>
          <div style={{ marginTop: 4, fontSize: 8 }}>AND MORE</div>
          <div style={{ marginTop: 8, display: "flex", gap: 1 }}>{Array.from({length:12},(_,i)=><div key={i} style={{width:1,height:12,background:"#1a1a2e"}}/>)}</div>
        </div>
        <div className="ticket" style={{ bottom: 60, right: 30, transform: "rotate(-5deg)" }}>
          <div>ADMIT</div><div style={{ fontSize: 14, fontWeight: 900 }}>ONE</div>
          <div style={{ marginTop: 4, fontSize: 8 }}>{data.profile.collegeName.slice(0, 20).toUpperCase()}</div>
          <div style={{ marginTop: 8, display: "flex", gap: 1 }}>{Array.from({length:12},(_,i)=><div key={i} style={{width:1,height:12,background:"#1a1a2e"}}/>)}</div>
        </div>
        <div style={{ color: "rgba(255,255,255,0.6)", fontSize: 12, position: "absolute", bottom: 30, left: 24 }}>
          Your year of achievements,<br />stamped and sealed.
        </div>
        <Barcode />
      </div>
    </>
  );
}

/* ================= SPREAD 8: EXIT 2026 ================= */
function Exit2026({ data }: { data: AppData }) {
  return (
    <>
      <div className="page">
        <div className="eyebrow">Exit 2026</div>
        <div className="section-title" style={{ fontSize: 22 }}>Your year,<br />by the numbers.</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 4, marginTop: 16 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div className="big-num xs">{data.subjects.length}</div>
            <span className="tag tag-coral">subjects</span>
          </div>
          <div className="divider" />
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div className="big-num xs">6.3M</div>
            <span className="tag tag-yellow">notes pages</span>
          </div>
          <div className="divider" />
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div className="big-num xs">{data.goals.length}</div>
            <span className="tag tag-mint">goals set</span>
          </div>
        </div>
        <div style={{ marginTop: 16, display: "flex", gap: 6 }}>
          {data.goals.slice(0, 5).map(g => <div key={g.id} className="app-card" style={{ width: 40, height: 40, fontSize: 16 }}>{g.icon}</div>)}
        </div>
        <div style={{ fontSize: 10, color: "#888", marginTop: 8 }}>THE CLASSIFIED YOU, 2026</div>
        <Barcode />
      </div>
      <div className="page right">
        <div className="section-title" style={{ color: "var(--coral)", fontSize: 32 }}>SHIP IT<br />IN 2027?</div>
        <p className="section-desc mb-12" style={{ fontSize: 12 }}>One that got away.</p>
        <div style={{ padding: 14, borderRadius: 12, background: "rgba(0,0,0,0.04)", marginBottom: 12 }}>
          <div style={{ fontSize: 14, fontWeight: 800 }}>FocusBlock</div>
          <div style={{ fontSize: 11, color: "#888" }}>46 turns in, not shipped yet.</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 20 }}>
          <div className="exit-stamp">EXIT 2026<br />STAMP</div>
          <div style={{ width: 50, height: 50, borderRadius: "50%", background: "var(--yellow)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 800, color: "var(--ink)" }}>HELLO<br />2027</div>
        </div>
        <div style={{ marginTop: 16 }}>
          <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 1, color: "#888", marginBottom: 6 }}>2027 GOALS</div>
          {data.goals.filter(g => g.targetYear === "2027" || g.targetYear === "2028").map(g => (
            <div key={g.id} style={{ padding: 8, borderRadius: 8, background: "rgba(58,74,107,0.06)", marginBottom: 4, fontSize: 12 }}>
              <span style={{ marginRight: 6 }}>{g.icon}</span>{g.title}
            </div>
          ))}
        </div>
        <Barcode />
      </div>
    </>
  );
}

/* ================= SPREAD 9: WHAT'S NEXT ================= */
function WhatsNext({ data }: { data: AppData }) {
  return (
    <>
      <div className="cover-book" style={{ boxShadow: "0 20px 60px rgba(0,0,0,0.5)" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 2, maxWidth: 80, margin: "auto" }}>
          {Array.from({ length: 16 }, (_, i) => {
            const isDot = (i >= 3 && i <= 6) || (i >= 9 && i <= 12);
            return <div key={i} style={{ width: 10, height: 10, borderRadius: "50%", background: isDot ? "rgba(255,255,255,0.7)" : "transparent" }} />;
          })}
        </div>
        <div className="name" style={{ marginTop: "auto" }}>AI STUDIO BUILDER PASSPORT</div>
      </div>
      <div style={{ position: "absolute", right: 0, top: "50%", transform: "translateY(-50%)", width: "45%", padding: 24, background: "var(--cream)", borderRadius: 8, boxShadow: "4px 4px 20px rgba(0,0,0,0.2)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div style={{ fontSize: 16, fontWeight: 800 }}>What Will You<br />Build Next?</div>
          <div style={{ fontSize: 11, fontWeight: 700, color: "var(--book)" }}>AI Studio<br />2027</div>
        </div>
        <div style={{ marginTop: 16, padding: 16, borderRadius: 8, background: "rgba(0,0,0,0.04)", textAlign: "center" }}>
          <div style={{ fontSize: 48 }}>🎁</div>
          <div style={{ fontSize: 11, color: "#888", marginTop: 4 }}>Continue draft · {data.goals.length} goals</div>
        </div>
        <div style={{ marginTop: 12, padding: 12, borderRadius: 8, background: "#fff", border: "1px solid rgba(0,0,0,0.1)" }}>
          <div style={{ fontSize: 12, fontWeight: 700 }}>Open &quot;{data.goals[0]?.title || "IIT Bombay"}&quot; goal</div>
          <div style={{ fontSize: 10, color: "#888", marginTop: 2 }}>→</div>
        </div>
        <div style={{ marginTop: 8, padding: 12, borderRadius: 8, background: "var(--ink)", color: "#fff", textAlign: "center", fontWeight: 700, fontSize: 13 }}>Start a new goal →</div>
      </div>
    </>
  );
}

/* ================= EDIT MODALS ================= */
function ProfileEditModal({ data, update, open, onClose }: { data: AppData; update: (fn:(d:AppData)=>AppData)=>void; open: boolean; onClose: ()=>void }) {
  const [form, setForm] = useState(data.profile);
  useEffect(() => { if (open) setForm(data.profile); }, [open, data.profile]);
  if (!open) return null;
  const fields: { key: keyof typeof form; label: string; type?: string }[] = [
    { key:"fullName", label:"Full Name" },
    { key:"dob", label:"Date of Birth", type:"date" },
    { key:"collegeName", label:"College Name" },
    { key:"department", label:"Department" },
    { key:"course", label:"Course" },
    { key:"semester", label:"Current Semester" },
    { key:"session", label:"Academic Session" },
    { key:"admissionYear", label:"Admission Year" },
    { key:"rollNumber", label:"Roll Number" },
    { key:"address", label:"Address" },
    { key:"email", label:"Email" },
    { key:"phone", label:"Phone" },
    { key:"photoUrl", label:"Photo URL" },
    { key:"intro", label:"Introduction", type:"textarea" },
    { key:"interests", label:"Interests", type:"textarea" },
    { key:"skills", label:"Skills", type:"textarea" },
    { key:"hobbies", label:"Hobbies", type:"textarea" },
    { key:"favSubjects", label:"Favourite Subjects", type:"textarea" },
    { key:"careerAmbitions", label:"Career Ambitions", type:"textarea" },
    { key:"engInterests", label:"Engineering Interests", type:"textarea" },
    { key:"achievements", label:"Achievements", type:"textarea" },
    { key:"strengths", label:"Strengths", type:"textarea" },
    { key:"improvements", label:"Areas for Improvement", type:"textarea" },
  ];
  return (
    <Modal open={open} onClose={onClose}>
      <h3>✏️ Edit Profile</h3>
      {fields.map(f => (
        <div key={f.key}>
          <label style={{fontSize:11,marginBottom:3,display:"block",color:"rgba(255,255,255,0.5)"}}>{f.label}</label>
          {f.type === "textarea" ? (
            <textarea value={String(form[f.key]||"")} onChange={e => setForm({...form, [f.key]: e.target.value})} />
          ) : (
            <input type={f.type||"text"} value={String(form[f.key]||"")} onChange={e => setForm({...form, [f.key]: e.target.value})} />
          )}
        </div>
      ))}
      <div style={{display:"flex",gap:8,marginTop:8}}>
        <button className="btn btn-primary" onClick={() => { update(d => ({...d, profile: form})); onClose(); }}>Save</button>
        <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
      </div>
    </Modal>
  );
}

function SubjectsEditModal({ data, update, open, onClose }: { data:AppData; update:(fn:(d:AppData)=>AppData)=>void; open:boolean; onClose:()=>void }) {
  const [subjects, setSubjects] = useState<Subject[]>(data.subjects);
  useEffect(()=>{if(open)setSubjects(data.subjects);},[open,data.subjects]);
  if(!open) return null;
  return (
    <Modal open={open} onClose={onClose}>
      <h3>📚 Edit Subjects</h3>
      {subjects.map((s,i) => (
        <div key={s.id} style={{marginBottom:12,padding:12,borderRadius:12,background:"rgba(255,255,255,0.04)"}}>
          <input placeholder="Subject Name" value={s.name} onChange={e=>{const a=[...subjects];a[i]={...a[i],name:e.target.value};setSubjects(a);}}/>
          <input placeholder="Code" value={s.code} onChange={e=>{const a=[...subjects];a[i]={...a[i],code:e.target.value};setSubjects(a);}}/>
          <div style={{display:"flex",gap:6}}>
            <input placeholder="Present" type="number" value={s.attendance.present} onChange={e=>{const a=[...subjects];a[i]={...a[i],attendance:{...a[i].attendance,present:Number(e.target.value)}};setSubjects(a);}} style={{flex:1}}/>
            <input placeholder="Total" type="number" value={s.attendance.total} onChange={e=>{const a=[...subjects];a[i]={...a[i],attendance:{...a[i].attendance,total:Number(e.target.value)}};setSubjects(a);}} style={{flex:1}}/>
          </div>
          <button className="btn btn-ghost btn-sm" style={{color:"#ff6b6b"}} onClick={()=>setSubjects(subjects.filter(x=>x.id!==s.id))}>Remove</button>
        </div>
      ))}
      <button className="btn btn-ghost btn-sm" onClick={()=>setSubjects([...subjects,{id:uid(),code:"",name:"",attendance:{present:0,total:0},marks:{internal:0,external:0,max:100},notes:""}])}>+ Add Subject</button>
      <div style={{display:"flex",gap:8,marginTop:12}}>
        <button className="btn btn-primary" onClick={()=>{update(d=>({...d,subjects}));onClose();}}>Save</button>
        <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
      </div>
    </Modal>
  );
}

function GoalsEditModal({ data, update, open, onClose }: { data:AppData; update:(fn:(d:AppData)=>AppData)=>void; open:boolean; onClose:()=>void }) {
  const [goals, setGoals] = useState<Goal[]>(data.goals);
  useEffect(()=>{if(open)setGoals(data.goals);},[open,data.goals]);
  if(!open) return null;
  return (
    <Modal open={open} onClose={onClose}>
      <h3>🏆 Edit Goals</h3>
      {goals.map((g,i) => (
        <div key={g.id} style={{marginBottom:12,padding:12,borderRadius:12,background:"rgba(255,255,255,0.04)"}}>
          <div style={{display:"flex",gap:6}}>
            <input placeholder="Icon" value={g.icon} onChange={e=>{const a=[...goals];a[i]={...a[i],icon:e.target.value};setGoals(a);}} style={{width:60}}/>
            <input placeholder="Title" value={g.title} onChange={e=>{const a=[...goals];a[i]={...a[i],title:e.target.value};setGoals(a);}} style={{flex:1}}/>
          </div>
          <textarea placeholder="Description" value={g.description} onChange={e=>{const a=[...goals];a[i]={...a[i],description:e.target.value};setGoals(a);}}/>
          <div style={{display:"flex",gap:6}}>
            <input placeholder="Target Year" value={g.targetYear} onChange={e=>{const a=[...goals];a[i]={...a[i],targetYear:e.target.value};setGoals(a);}} style={{flex:1}}/>
            <input placeholder="Progress %" type="number" min={0} max={100} value={g.progress} onChange={e=>{const a=[...goals];a[i]={...a[i],progress:Number(e.target.value)};setGoals(a);}} style={{flex:1}}/>
          </div>
          <button className="btn btn-ghost btn-sm" style={{color:"#ff6b6b"}} onClick={()=>setGoals(goals.filter(x=>x.id!==g.id))}>Remove</button>
        </div>
      ))}
      <button className="btn btn-ghost btn-sm" onClick={()=>setGoals([...goals,{id:uid(),title:"",icon:"🎯",description:"",targetYear:"2026",progress:0}])}>+ Add Goal</button>
      <div style={{display:"flex",gap:8,marginTop:12}}>
        <button className="btn btn-primary" onClick={()=>{update(d=>({...d,goals}));onClose();}}>Save</button>
        <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
      </div>
    </Modal>
  );
}
