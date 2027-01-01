"use client";
import { useState, useEffect, useRef, useCallback } from "react";
import { useStore } from "@/lib/useStore";
import { AppData, Subject, JeeChecklist, Goal, Teacher, defaultSubjects } from "@/lib/data";

/* ================= HELPERS ================= */
const uid = () => Math.random().toString(36).slice(2, 10);
const pct = (p: number, t: number) => t > 0 ? Math.round((p / t) * 100) : 0;
const attColor = (p: number) => p >= 75 ? "att-good" : p >= 60 ? "att-mid" : "att-low";

/* ================= CONFETTI ================= */
function Confetti() {
  const colors = ["#667eea","#f093fb","#00f2fe","#fee140","#fa709a","#38ef7d"];
  return <>{Array.from({length:30}).map((_,i)=>(
    <div key={i} className="confetti" style={{ left:`${Math.random()*100}%`, background:colors[i%colors.length], borderRadius:Math.random()>.5?"50%":"2px", animationDuration:`${2+Math.random()*3}s`, animationDelay:`${Math.random()*2}s`, width:`${6+Math.random()*8}px`, height:`${6+Math.random()*8}px` }}/>
  ))}</>;
}

/* ================= ANIMATED NUMBER ================= */
function AnimNum({ target, suffix="" }: { target: number; suffix?: string }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    const dur = 1200, t0 = performance.now();
    const step = (t: number) => {
      const p = Math.min((t-t0)/dur,1);
      setN(Math.floor((1-Math.pow(1-p,3))*target));
      if(p<1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target]);
  const display = n>=1000 ? `${(n/1000).toFixed(1)}k` : n.toString();
  return <span className="stat-big">{display}{suffix}</span>;
}

/* ================= PROGRESS RING ================= */
function Ring({ value, max, color, size=120 }: { value:number; max:number; color:string; size?:number }) {
  const r = (size-14)/2, c = 2*Math.PI*r, off = c - (value/max)*c;
  return (
    <div className="ring-wrap" style={{width:size,height:size}}>
      <svg width={size} height={size}>
        <circle className="ring-bg" cx={size/2} cy={size/2} r={r} fill="none" strokeWidth="7"/>
        <circle className="ring-fg" cx={size/2} cy={size/2} r={r} fill="none" strokeWidth="7" stroke={color} strokeDasharray={c} strokeDashoffset={off}/>
      </svg>
      <div style={{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:800,fontSize:size/4}}>
        {max>0?Math.round(value/max*100):0}%
      </div>
    </div>
  );
}

/* ================= MODAL ================= */
function Modal({ open, onClose, children }: { open:boolean; onClose:()=>void; children:React.ReactNode }) {
  if (!open) return null;
  return <div className="modal-overlay" onClick={onClose}><div className="modal-box" onClick={e=>e.stopPropagation()}>{children}</div></div>;
}

/* ================= MAIN APP ================= */
export default function Page() {
  const { data, update } = useStore();
  const [activeChapter, setActiveChapter] = useState(0);
  const [showOrder, setShowOrder] = useState(false);
  const [editModal, setEditModal] = useState<string | null>(null);
  const [noSnap, setNoSnap] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // scroll observer for active chapter
  useEffect(() => {
    const container = scrollRef.current;
    if (!container || !data) return;
    const chapters = container.querySelectorAll("[data-chapter]");
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting && e.intersectionRatio > 0.5) {
        const idx = Number((e.target as HTMLElement).dataset.chapter);
        if (!isNaN(idx)) setActiveChapter(idx);
      }});
    }, { root: container, threshold: 0.5 });
    chapters.forEach(c => obs.observe(c));
    return () => obs.disconnect();
  }, [data?.chapters]);

  const scrollToChapter = useCallback((idx: number) => {
    const container = scrollRef.current;
    if (!container) return;
    const chapters = container.querySelectorAll("[data-chapter]");
    if (chapters[idx]) chapters[idx].scrollIntoView({ behavior: "smooth" });
  }, []);

  if (!data) return <div style={{display:"flex",alignItems:"center",justifyContent:"center",height:"100vh"}}><div className="grad-text" style={{fontSize:24,fontWeight:700}}>Loading...</div></div>;

  const visibleChapters = data.chapters.filter(c => c.visible);

  const renderChapter = (chapterId: string, idx: number) => {
    switch (chapterId) {
      case "cover": return <CoverChapter data={data} key={idx}/>;
      case "about": return <AboutChapter data={data} update={update} key={idx} edit={() => setEditModal("about")}/>;
      case "college": return <CollegeChapter data={data} update={update} key={idx} edit={() => setEditModal("college")}/>;
      case "teachers": return <TeachersChapter data={data} update={update} key={idx} edit={() => setEditModal("teachers")}/>;
      case "subjects": return <SubjectsChapter data={data} update={update} key={idx} edit={() => setEditModal("subjects")}/>;
      case "attendance": return <AttendanceChapter data={data} update={update} key={idx}/>;
      case "jee": return <JeeChapter data={data} update={update} key={idx}/>;
      case "goals": return <GoalsChapter data={data} update={update} key={idx} edit={() => setEditModal("goals")}/>;
      case "internship": return <InternshipChapter data={data} update={update} key={idx} edit={() => setEditModal("internship")}/>;
      case "chinese": return <ChineseChapter data={data} update={update} key={idx} edit={() => setEditModal("chinese")}/>;
      case "heatmap": return <HeatmapChapter data={data} key={idx}/>;
      case "passport": return <PassportChapter data={data} key={idx}/>;
      default: return <ExtraChapter data={data} update={update} chapterId={chapterId} key={idx}/>;
    }
  };

  return (
    <>
      {/* TOP BAR */}
      <div className="top-bar">
        <div className="logo grad-text">✦ Prashant&apos;s 2026</div>
        <div className="actions">
          <button className="icon-btn" onClick={() => setShowOrder(v => !v)} title="Reorder Pages">☰</button>
          <button className="icon-btn" onClick={() => setEditModal("profile")} title="Edit Profile">✏️</button>
        </div>
      </div>

      {/* NAV DOTS */}
      <div className="nav-rail">
        {visibleChapters.map((_, i) => (
          <button key={i} className={`nav-dot${i === activeChapter ? " active" : ""}`} onClick={() => scrollToChapter(i)} title={visibleChapters[i].title}/>
        ))}
      </div>

      {/* PAGE COUNTER */}
      <div className="page-counter">
        {activeChapter + 1} / {visibleChapters.length}
      </div>

      {/* ORDER PANEL */}
      <div className={`order-panel${showOrder ? " open" : ""}`}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20}}>
          <h3 style={{fontSize:18,fontWeight:700}}>📑 Page Order</h3>
          <button className="btn btn-ghost btn-sm" onClick={() => setShowOrder(false)}>✕</button>
        </div>
        <p className="desc mb-16">Drag to reorder pages. Toggle visibility.</p>
        {data.chapters.map((ch, i) => (
          <div key={ch.id} className="order-item" draggable
            onDragStart={e => { e.dataTransfer.setData("text/plain", String(i)); (e.target as HTMLElement).classList.add("dragging"); }}
            onDragEnd={e => (e.target as HTMLElement).classList.remove("dragging")}
            onDragOver={e => e.preventDefault()}
            onDrop={e => {
              e.preventDefault();
              const from = Number(e.dataTransfer.getData("text/plain"));
              const to = i;
              if (from === to) return;
              update(d => {
                const arr = [...d.chapters];
                const [item] = arr.splice(from, 1);
                arr.splice(to, 0, item);
                return { ...d, chapters: arr };
              });
            }}
          >
            <span className="grip">⠿</span>
            <span className="idx">{i+1}</span>
            <span style={{flex:1,fontSize:14}}>{ch.emoji} {ch.title}</span>
            <label style={{display:"flex",alignItems:"center",gap:4,cursor:"pointer",fontSize:11,color:"var(--muted)"}}>
              <input type="checkbox" checked={ch.visible} onChange={() => update(d => {
                const arr = [...d.chapters]; arr[i] = {...arr[i], visible: !arr[i].visible};
                return {...d, chapters: arr};
              })} style={{width:14,height:14,accentColor:"#667eea"}}/>
              Show
            </label>
          </div>
        ))}
      </div>

      {/* SCROLL CONTAINER */}
      <div className={`snap-box${noSnap ? " no-snap" : ""}`} ref={scrollRef}>
        {data.chapters.filter(c => c.visible).map((ch, i) => (
          <div key={ch.id} data-chapter={i}>{renderChapter(ch.id, i)}</div>
        ))}
      </div>

      {/* EDIT MODALS */}
      <ProfileEditModal data={data} update={update} open={editModal === "profile"} onClose={() => setEditModal(null)}/>
      <AboutEditModal data={data} update={update} open={editModal === "about"} onClose={() => setEditModal(null)}/>
      <CollegeEditModal data={data} update={update} open={editModal === "college"} onClose={() => setEditModal(null)}/>
      <TeachersEditModal data={data} update={update} open={editModal === "teachers"} onClose={() => setEditModal(null)}/>
      <SubjectsEditModal data={data} update={update} open={editModal === "subjects"} onClose={() => setEditModal(null)}/>
      <GoalsEditModal data={data} update={update} open={editModal === "goals"} onClose={() => setEditModal(null)}/>
      <InternshipEditModal data={data} update={update} open={editModal === "internship"} onClose={() => setEditModal(null)}/>
      <ChineseEditModal data={data} update={update} open={editModal === "chinese"} onClose={() => setEditModal(null)}/>
    </>
  );
}

/* ========================================
   CHAPTERS
======================================== */

function CoverChapter({ data }: { data: AppData }) {
  return (
    <div className="chapter" style={{position:"relative",overflow:"hidden"}}>
      <div className="bg-grad bg-animated"/>
      <div className="orb" style={{width:300,height:300,background:"#667eea",top:"10%",left:"-5%"}}/>
      <div className="orb" style={{width:250,height:250,background:"#f093fb",top:"60%",right:"-5%",animationDelay:"-3s"}}/>
      <div className="orb" style={{width:200,height:200,background:"#00f2fe",bottom:"5%",left:"30%",animationDelay:"-5s"}}/>
      <div className="glass" style={{textAlign:"center",maxWidth:460}}>
        <div className="glow"/>
        <div className="fade-up d1"><div className="subtitle mb-16">Personal Progress Diary</div></div>
        <div className="fade-up d2"><h1 style={{fontSize:68,fontWeight:900,lineHeight:1}}><span className="grad-text">2026</span></h1></div>
        <div className="fade-up d2"><h2 style={{fontSize:28,fontWeight:700,marginTop:4}}>Wrapped</h2></div>
        <div className="fade-up d3"><div className="emoji-row" style={{justifyContent:"center",margin:"20px 0"}}><span>🎉</span><span>✨</span><span>🚀</span><span>💜</span></div></div>
        <div className="fade-up d4"><p style={{fontSize:22,fontWeight:700}}>{data.profile.fullName}</p></div>
        <div className="fade-up d5"><p className="desc">{data.profile.department} · {data.profile.collegeName}</p></div>
        <div className="stamp"><span>Verified<br/>2026</span></div>
      </div>
      <div className="scroll-hint"><span>Swipe down</span><div className="arr"/></div>
    </div>
  );
}

function AboutChapter({ data, update, edit }: { data: AppData; update: (fn:(d:AppData)=>AppData)=>void; edit: ()=>void }) {
  const p = data.profile;
  return (
    <div className="chapter" style={{position:"relative",overflow:"hidden"}}>
      <div className="bg-grad" style={{background:"linear-gradient(135deg,#0a0a2e 0%,#1a0a3e 50%,#0a1a3e 100%)"}}/>
      <div className="orb" style={{width:280,height:280,background:"#764ba2",top:"15%",right:"0%"}}/>
      <div className="glass wide">
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}>
          <span className="subtitle">👤 About Me</span>
          <button className="btn btn-ghost btn-sm" onClick={edit}>Edit</button>
        </div>
        <div className="text-center mb-16">
          <div className="avatar-lg" style={{background:"linear-gradient(135deg,#667eea,#764ba2)"}}>
            {p.photoUrl ? <img src={p.photoUrl} alt="Profile"/> : <span style={{fontSize:36}}>👤</span>}
          </div>
          <h3 style={{fontSize:22,fontWeight:800}}>{p.fullName}</h3>
          <p className="desc">{p.department} · {p.semester}</p>
        </div>
        <div className="divider"/>
        <InfoRow label="College" value={p.collegeName}/>
        <InfoRow label="DOB" value={p.dob}/>
        <InfoRow label="Session" value={p.session}/>
        <InfoRow label="Roll No" value={p.rollNumber || "—"}/>
        <div className="divider"/>
        <div className="mb-12"><span style={{fontSize:12,fontWeight:600,color:"var(--muted)"}}>INTRODUCTION</span><p className="desc mt-8">{p.intro}</p></div>
        <div className="grid2 mt-12">
          <div style={{padding:12,borderRadius:16,background:"rgba(255,255,255,0.04)"}}>
            <div style={{fontSize:11,fontWeight:600,color:"var(--muted)",marginBottom:4}}>🎯 INTERESTS</div>
            <p style={{fontSize:13,lineHeight:1.5}}>{p.interests}</p>
          </div>
          <div style={{padding:12,borderRadius:16,background:"rgba(255,255,255,0.04)"}}>
            <div style={{fontSize:11,fontWeight:600,color:"var(--muted)",marginBottom:4}}>💡 SKILLS</div>
            <p style={{fontSize:13,lineHeight:1.5}}>{p.skills}</p>
          </div>
        </div>
        <div className="grid2 mt-8">
          <div style={{padding:12,borderRadius:16,background:"rgba(255,255,255,0.04)"}}>
            <div style={{fontSize:11,fontWeight:600,color:"var(--muted)",marginBottom:4}}>🎮 HOBBIES</div>
            <p style={{fontSize:13,lineHeight:1.5}}>{p.hobbies}</p>
          </div>
          <div style={{padding:12,borderRadius:16,background:"rgba(255,255,255,0.04)"}}>
            <div style={{fontSize:11,fontWeight:600,color:"var(--muted)",marginBottom:4}}>📚 FAV SUBJECTS</div>
            <p style={{fontSize:13,lineHeight:1.5}}>{p.favSubjects}</p>
          </div>
        </div>
        <div className="mt-8" style={{padding:12,borderRadius:16,background:"rgba(255,255,255,0.04)"}}>
          <div style={{fontSize:11,fontWeight:600,color:"var(--muted)",marginBottom:4}}>🚀 CAREER AMBITIONS</div>
          <p style={{fontSize:13,lineHeight:1.5}}>{p.careerAmbitions}</p>
        </div>
        <div className="grid2 mt-8">
          <div style={{padding:12,borderRadius:16,background:"rgba(255,255,255,0.04)"}}>
            <div style={{fontSize:11,fontWeight:600,color:"var(--muted)",marginBottom:4}}>⚙️ ENGINEERING INTERESTS</div>
            <p style={{fontSize:13,lineHeight:1.5}}>{p.engInterests}</p>
          </div>
          <div style={{padding:12,borderRadius:16,background:"rgba(255,255,255,0.04)"}}>
            <div style={{fontSize:11,fontWeight:600,color:"var(--muted)",marginBottom:4}}>🏆 ACHIEVEMENTS</div>
            <p style={{fontSize:13,lineHeight:1.5}}>{p.achievements}</p>
          </div>
        </div>
        <div className="grid2 mt-8">
          <div style={{padding:12,borderRadius:16,background:"rgba(56,239,125,0.08)",border:"1px solid rgba(56,239,125,0.15)"}}>
            <div style={{fontSize:11,fontWeight:600,color:"#38ef7d",marginBottom:4}}>💪 STRENGTHS</div>
            <p style={{fontSize:13,lineHeight:1.5}}>{p.strengths}</p>
          </div>
          <div style={{padding:12,borderRadius:16,background:"rgba(250,112,154,0.08)",border:"1px solid rgba(250,112,154,0.15)"}}>
            <div style={{fontSize:11,fontWeight:600,color:"#fa709a",marginBottom:4}}>📈 IMPROVEMENTS</div>
            <p style={{fontSize:13,lineHeight:1.5}}>{p.improvements}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function CollegeChapter({ data, update, edit }: { data: AppData; update: (fn:(d:AppData)=>AppData)=>void; edit: ()=>void }) {
  return (
    <div className="chapter" style={{position:"relative",overflow:"hidden"}}>
      <div className="bg-grad" style={{background:"linear-gradient(135deg,#0d1117 0%,#1a2332 50%,#0a1628 100%)"}}/>
      <div className="orb" style={{width:300,height:300,background:"#4facfe",top:"20%",left:"-10%",filter:"blur(100px)",opacity:.3}}/>
      <div className="glass wide">
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}>
          <span className="subtitle">🏛️ College</span>
          <button className="btn btn-ghost btn-sm" onClick={edit}>Edit</button>
        </div>
        <div className="text-center mb-16">
          <div style={{fontSize:56,marginBottom:8}}>🏫</div>
          <h3 style={{fontSize:20,fontWeight:800}}>{data.profile.collegeName}</h3>
          <p className="desc">{data.profile.address}</p>
        </div>
        <div className="grid2">
          <StatBox label="Established" value="1960" emoji="📅"/>
          <StatBox label="Type" value="Government" emoji="🏛️"/>
          <StatBox label="Affiliated" value="SBTE Bihar" emoji="📜"/>
          <StatBox label="Approved" value="AICTE" emoji="✅"/>
        </div>
        <div className="divider"/>
        <InfoRow label="Department" value={data.profile.department}/>
        <InfoRow label="Course" value={data.profile.course}/>
        <InfoRow label="Current Semester" value={data.profile.semester}/>
        <InfoRow label="Session" value={data.profile.session}/>
        <InfoRow label="Admission Year" value={data.profile.admissionYear}/>
        <InfoRow label="Roll Number" value={data.profile.rollNumber || "Not set"}/>
        <div className="divider"/>
        <div style={{padding:14,borderRadius:16,background:"rgba(79,172,254,0.08)",border:"1px solid rgba(79,172,254,0.15)"}}>
          <p style={{fontSize:13,lineHeight:1.6}} className="desc">
            🏛️ Government Polytechnic Muzaffarpur was established in 1960 (originally Tirhut Technical Institute, founded 1924). It is one of the oldest polytechnic institutes in Bihar, offering diploma courses in Mechanical, Civil, Electrical, Electronics, and Computer Science Engineering. Located in the heart of Muzaffarpur city.
          </p>
        </div>
      </div>
    </div>
  );
}

function TeachersChapter({ data, update, edit }: { data: AppData; update: (fn:(d:AppData)=>AppData)=>void; edit: ()=>void }) {
  const colors = ["#667eea","#f093fb","#00f2fe","#fa709a","#38ef7d","#fee140","#fc5c7d","#0ba360","#764ba2","#4facfe"];
  return (
    <div className="chapter" style={{position:"relative",overflow:"hidden"}}>
      <div className="bg-grad" style={{background:"linear-gradient(135deg,#0a0a2e 0%,#1a0a3e 50%,#2d1b4e 100%)"}}/>
      <div className="orb" style={{width:260,height:260,background:"#f093fb",bottom:"10%",right:"5%",filter:"blur(80px)",opacity:.3}}/>
      <div className="glass wide">
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}>
          <span className="subtitle">👨‍🏫 Mechanical Dept. Teachers</span>
          <button className="btn btn-ghost btn-sm" onClick={edit}>Edit</button>
        </div>
        <p className="desc mb-12" style={{fontSize:12}}>Government Polytechnic Muzaffarpur — Mechanical Engineering Faculty</p>
        <div style={{display:"flex",flexDirection:"column",gap:8,maxHeight:420,overflowY:"auto",paddingRight:4}}>
          {data.teachers.map((t, i) => (
            <div key={i} className="teacher-card">
              <div className="teacher-avatar" style={{background:`${colors[i%colors.length]}33`,color:colors[i%colors.length]}}>
                {t.name.split(" ").map(w=>w[0]).slice(0,2).join("")}
              </div>
              <div style={{flex:1,minWidth:0}}>
                <div style={{fontSize:14,fontWeight:600,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"}}>{t.name}</div>
                <div style={{fontSize:12,color:"var(--muted)"}}>{t.designation} · {t.qualification}</div>
              </div>
              <div className="chip" style={{fontSize:10,padding:"4px 8px"}}>{t.type}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function SubjectsChapter({ data, update, edit }: { data: AppData; update: (fn:(d:AppData)=>AppData)=>void; edit: ()=>void }) {
  const colors = ["#667eea","#f093fb","#4facfe","#fa709a","#38ef7d","#fee140"];
  return (
    <div className="chapter" style={{position:"relative",overflow:"hidden"}}>
      <div className="bg-grad" style={{background:"linear-gradient(135deg,#0a1628 0%,#162447 50%,#1f4068 100%)"}}/>
      <div className="orb" style={{width:280,height:280,background:"#4facfe",top:"30%",right:"-5%",filter:"blur(80px)",opacity:.3}}/>
      <div className="glass wide">
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}>
          <span className="subtitle">📚 4th Sem Subjects</span>
          <button className="btn btn-ghost btn-sm" onClick={edit}>Edit</button>
        </div>
        {data.subjects.map((s, i) => {
          const totalMarks = s.marks.internal + s.marks.external;
          return (
            <div key={s.id} className="subj-row">
              <div className="head">
                <div>
                  <span className="name">{s.name}</span>
                  <span style={{fontSize:11,color:"var(--muted)",marginLeft:8}}>{s.code}</span>
                </div>
                <span className="pct" style={{color:colors[i%colors.length]}}>{totalMarks}/{s.marks.max}</span>
              </div>
              <div className="bar-track">
                <div className="bar-fill" style={{width:`${(totalMarks/s.marks.max)*100}%`,background:colors[i%colors.length]}}/>
              </div>
              <div style={{display:"flex",justifyContent:"space-between",marginTop:6,fontSize:11,color:"var(--muted)"}}>
                <span>Internal: {s.marks.internal}</span>
                <span>External: {s.marks.external}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function AttendanceChapter({ data, update }: { data: AppData; update: (fn:(d:AppData)=>AppData)=>void }) {
  const totalP = data.subjects.reduce((a,s)=>a+s.attendance.present,0);
  const totalT = data.subjects.reduce((a,s)=>a+s.attendance.total,0);
  const overallPct = pct(totalP, totalT);
  return (
    <div className="chapter" style={{position:"relative",overflow:"hidden"}}>
      <div className="bg-grad" style={{background:"linear-gradient(135deg,#0a0a0a 0%,#1a0a2e 50%,#0a1a0a 100%)"}}/>
      <div className="orb" style={{width:260,height:260,background:"#38ef7d",top:"15%",left:"10%",filter:"blur(80px)",opacity:.3}}/>
      <div className="glass wide">
        <div className="text-center mb-16">
          <span className="subtitle">📊 Attendance Tracker</span>
          <div className="mt-16" style={{display:"flex",justifyContent:"center"}}>
            <Ring value={overallPct} max={100} color={overallPct>=75?"#38ef7d":overallPct>=60?"#fee140":"#fa709a"} size={140}/>
          </div>
          <p className="desc mt-8">Overall Attendance: <strong className={attColor(overallPct)}>{overallPct}%</strong></p>
        </div>
        <div className="divider"/>
        {data.subjects.map(s => {
          const p = pct(s.attendance.present, s.attendance.total);
          return (
            <div key={s.id} className="subj-row">
              <div className="head">
                <span className="name">{s.name}</span>
                <span className={`pct ${attColor(p)}`}>{p}%</span>
              </div>
              <div className="bar-track">
                <div className="bar-fill" style={{width:`${p}%`,background:p>=75?"#38ef7d":p>=60?"#fee140":"#fa709a"}}/>
              </div>
              <div style={{display:"flex",justifyContent:"space-between",marginTop:6,fontSize:11,color:"var(--muted)"}}>
                <span>Present: {s.attendance.present}</span>
                <span>Total: {s.attendance.total}</span>
                <button className="btn btn-ghost btn-sm" style={{padding:"2px 8px",fontSize:10}}
                  onClick={() => update(d => ({...d, subjects: d.subjects.map(x => x.id===s.id ? {...x, attendance:{present:x.attendance.present+1,total:x.attendance.total+1}} : x)}))}>
                  +1
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function JeeChapter({ data, update }: { data: AppData; update: (fn:(d:AppData)=>AppData)=>void }) {
  const total = data.jeeChecklist.length;
  const done = data.jeeChecklist.filter(j=>j.done).length;
  const subjects = ["Physics","Chemistry","Mathematics"];
  return (
    <div className="chapter" style={{position:"relative",overflow:"hidden"}}>
      <div className="bg-grad" style={{background:"linear-gradient(135deg,#1a0000 0%,#2d0a0a 50%,#1a0a1a 100%)"}}/>
      <div className="orb" style={{width:280,height:280,background:"#fa709a",top:"20%",right:"5%",filter:"blur(80px)",opacity:.3}}/>
      <div className="glass wide">
        <div className="text-center mb-16">
          <span className="subtitle">🎯 JEE Preparation</span>
          <h3 className="mt-8" style={{fontSize:20,fontWeight:800}}>JEE Main & Advanced 2028</h3>
          <p className="desc">Started: 2027 | Target: IIT Bombay / NIT Trichy</p>
          <div className="mt-16" style={{display:"flex",justifyContent:"center",gap:16}}>
            <Ring value={done} max={total} color="#fa709a" size={110}/>
          </div>
          <p className="desc mt-8">{done}/{total} topics completed</p>
        </div>
        {subjects.map(sub => {
          const items = data.jeeChecklist.filter(j => j.subject === sub);
          const subDone = items.filter(j=>j.done).length;
          return (
            <div key={sub} className="mt-12">
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
                <span style={{fontSize:14,fontWeight:700}}>{sub === "Physics" ? "⚛️" : sub === "Chemistry" ? "🧪" : "📐"} {sub}</span>
                <span style={{fontSize:12,color:"var(--muted)"}}>{subDone}/{items.length}</span>
              </div>
              <div style={{maxHeight:150,overflowY:"auto"}}>
                {items.map(j => (
                  <div key={j.id} className={`check-item${j.done?" done":""}`} onClick={() => update(d => ({...d, jeeChecklist: d.jeeChecklist.map(x => x.id===j.id ? {...x, done:!x.done} : x)}))}>
                    <div className="check-box">{j.done ? "✓" : ""}</div>
                    <span style={{fontSize:13}}>{j.topic}</span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function GoalsChapter({ data, update, edit }: { data: AppData; update: (fn:(d:AppData)=>AppData)=>void; edit: ()=>void }) {
  const colors = ["#667eea","#fa709a","#4facfe","#38ef7d","#fee140","#f093fb"];
  return (
    <div className="chapter" style={{position:"relative",overflow:"hidden"}}>
      <div className="bg-grad" style={{background:"linear-gradient(135deg,#0a001a 0%,#1a0033 50%,#2d004d 100%)"}}/>
      <div className="orb" style={{width:300,height:300,background:"#ff00cc",top:"20%",left:"20%",filter:"blur(80px)",opacity:.3}}/>
      <div className="glass wide">
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}>
          <span className="subtitle">🏆 Goals & Targets</span>
          <button className="btn btn-ghost btn-sm" onClick={edit}>Edit</button>
        </div>
        <div style={{display:"flex",flexDirection:"column",gap:10}}>
          {data.goals.map((g, i) => (
            <div key={g.id} className="goal-card" style={{background: `${colors[i%colors.length]}12`, borderColor: `${colors[i%colors.length]}33`}}>
              <div className="icon">{g.icon}</div>
              <div style={{fontSize:16,fontWeight:700,marginBottom:4}}>{g.title}</div>
              <p className="desc" style={{fontSize:12,marginBottom:8}}>{g.description}</p>
              <div style={{fontSize:11,color:"var(--muted)",marginBottom:6}}>Target: {g.targetYear}</div>
              <div className="bar-track">
                <div className="bar-fill" style={{width:`${g.progress}%`,background:colors[i%colors.length]}}/>
              </div>
              <div style={{fontSize:11,color:"var(--muted)",marginTop:4}}>{g.progress}% complete</div>
            </div>
          ))}
        </div>
        {/* Motivational targets */}
        <div className="divider"/>
        <div className="grid2">
          <div style={{padding:14,borderRadius:16,background:"rgba(102,126,234,0.1)",border:"1px solid rgba(102,126,234,0.2)",textAlign:"center"}}>
            <div style={{fontSize:32,marginBottom:4}}>🏛️</div>
            <div style={{fontSize:14,fontWeight:700}}>IIT Bombay</div>
            <div style={{fontSize:11,color:"var(--muted)"}}>Dream College</div>
          </div>
          <div style={{padding:14,borderRadius:16,background:"rgba(240,147,251,0.1)",border:"1px solid rgba(240,147,251,0.2)",textAlign:"center"}}>
            <div style={{fontSize:32,marginBottom:4}}>🏫</div>
            <div style={{fontSize:14,fontWeight:700}}>NIT Trichy</div>
            <div style={{fontSize:11,color:"var(--muted)"}}>Alternative Goal</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function InternshipChapter({ data, update, edit }: { data: AppData; update: (fn:(d:AppData)=>AppData)=>void; edit: ()=>void }) {
  const int = data.internship;
  return (
    <div className="chapter" style={{position:"relative",overflow:"hidden"}}>
      <div className="bg-grad" style={{background:"linear-gradient(135deg,#0d1117 0%,#1a1040 50%,#0a1628 100%)"}}/>
      <div className="orb" style={{width:260,height:260,background:"#fee140",bottom:"15%",left:"5%",filter:"blur(80px)",opacity:.25}}/>
      <div className="glass">
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}>
          <span className="subtitle">💼 Internship</span>
          <button className="btn btn-ghost btn-sm" onClick={edit}>Edit</button>
        </div>
        <div className="text-center mb-16">
          <div style={{fontSize:56,marginBottom:8}}>🔧</div>
          <h3 style={{fontSize:20,fontWeight:800}}>July 2026 Internship</h3>
          <p className="desc">Between 4th & 5th Semester</p>
        </div>
        <div className="divider"/>
        <InfoRow label="Company" value={int.company || "Not set yet"}/>
        <InfoRow label="Role" value={int.role}/>
        <InfoRow label="Duration" value={int.duration}/>
        <InfoRow label="Start Date" value={int.startDate}/>
        <InfoRow label="Status" value={int.status}/>
        <div className="divider"/>
        <div style={{padding:14,borderRadius:16,background:"rgba(254,225,64,0.08)",border:"1px solid rgba(254,225,64,0.15)"}}>
          <div style={{fontSize:11,fontWeight:600,color:"#fee140",marginBottom:4}}>📝 NOTES</div>
          <p style={{fontSize:13,lineHeight:1.5}}>{int.notes}</p>
        </div>
        <div className="mt-16" style={{textAlign:"center"}}>
          <p className="desc" style={{fontSize:12}}>📅 Timeline: 4th Sem → <strong>July Internship</strong> → 5th Sem Start</p>
        </div>
      </div>
    </div>
  );
}

function ChineseChapter({ data, update, edit }: { data: AppData; update: (fn:(d:AppData)=>AppData)=>void; edit: ()=>void }) {
  const ch = data.chinese;
  return (
    <div className="chapter" style={{position:"relative",overflow:"hidden"}}>
      <div className="bg-grad" style={{background:"linear-gradient(135deg,#1a0000 0%,#2d0a0a 50%,#1a0000 100%)"}}/>
      <div className="orb" style={{width:280,height:280,background:"#fa709a",top:"20%",right:"0%",filter:"blur(80px)",opacity:.3}}/>
      <div className="glass">
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}>
          <span className="subtitle">🇨🇳 Chinese Language</span>
          <button className="btn btn-ghost btn-sm" onClick={edit}>Edit</button>
        </div>
        <div className="text-center mb-16">
          <div style={{fontSize:56,marginBottom:8}}>🀄</div>
          <h3 style={{fontSize:20,fontWeight:800}}>{ch.name}</h3>
          <p className="desc">Level: {ch.level}</p>
          <div className="mt-16" style={{display:"flex",justifyContent:"center"}}>
            <Ring value={ch.progress} max={100} color="#fa709a" size={120}/>
          </div>
        </div>
        <div className="divider"/>
        <div style={{padding:14,borderRadius:16,background:"rgba(250,112,154,0.08)",border:"1px solid rgba(250,112,154,0.15)"}}>
          <div style={{fontSize:11,fontWeight:600,color:"#fa709a",marginBottom:4}}>🎯 GOALS</div>
          <p style={{fontSize:13,lineHeight:1.5}}>{ch.goals}</p>
        </div>
        <div className="mt-12">
          <div style={{fontSize:11,fontWeight:600,color:"var(--muted)",marginBottom:8}}>📖 BASIC VOCABULARY</div>
          <div className="grid2">
            {[["你好 (Nǐ hǎo)","Hello"],["谢谢 (Xièxiè)","Thank you"],["学习 (Xuéxí)","Study"],["工程 (Gōngchéng)","Engineering"]].map(([ch2,en],i)=>(
              <div key={i} style={{padding:10,borderRadius:12,background:"rgba(255,255,255,0.04)",textAlign:"center"}}>
                <div style={{fontSize:14,fontWeight:600}}>{ch2}</div>
                <div style={{fontSize:11,color:"var(--muted)"}}>{en}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function HeatmapChapter({ data }: { data: AppData }) {
  const cells = Array.from({length:48}, (_, i) => Math.floor(Math.random()*5));
  return (
    <div className="chapter" style={{position:"relative",overflow:"hidden"}}>
      <div className="bg-grad" style={{background:"linear-gradient(135deg,#0a0a0a 0%,#0a1a0a 50%,#0a0a2e 100%)"}}/>
      <div className="orb" style={{width:260,height:260,background:"#38ef7d",bottom:"15%",right:"10%",filter:"blur(80px)",opacity:.3}}/>
      <div className="glass">
        <div className="text-center mb-16">
          <span className="subtitle">📈 Activity Map</span>
          <h3 className="mt-8" style={{fontSize:20,fontWeight:800}}>2026 Progress Heatmap</h3>
        </div>
        <div className="heat-grid mt-16">
          {cells.map((l, i) => <div key={i} className={`heat-cell${l>0?` l${Math.min(l,4)}`:""}`}/>)}
        </div>
        <div className="divider"/>
        <div className="grid3">
          <div className="text-center"><AnimNum target={data.subjects.reduce((a,s)=>a+s.attendance.present,0)}/><div className="label">Classes Attended</div></div>
          <div className="text-center"><AnimNum target={data.jeeChecklist.filter(j=>j.done).length}/><div className="label">JEE Topics</div></div>
          <div className="text-center"><AnimNum target={Math.round(data.chinese.progress)}/><div className="label">Chinese %</div></div>
        </div>
      </div>
    </div>
  );
}

function PassportChapter({ data }: { data: AppData }) {
  return (
    <div className="chapter" style={{position:"relative",overflow:"hidden"}}>
      <div className="bg-grad bg-animated"/>
      <Confetti/>
      <div className="orb orb-1"/><div className="orb orb-2"/>
      <div className="glass" style={{textAlign:"center",maxWidth:460,border:"1px solid rgba(255,255,255,0.2)"}}>
        <div className="subtitle mb-16">Builder Passport</div>
        <div className="avatar-lg" style={{background:"linear-gradient(135deg,#667eea,#764ba2)"}}>
          {data.profile.photoUrl ? <img src={data.profile.photoUrl} alt=""/>: <span style={{fontSize:36}}>👨‍💻</span>}
        </div>
        <h3 style={{fontSize:22,fontWeight:800,marginBottom:4}}>{data.profile.fullName}</h3>
        <p className="desc mb-16">{data.profile.department} · {data.profile.semester}</p>
        <div className="grid3 mb-16">
          <div style={{padding:12,borderRadius:16,background:"rgba(255,255,255,0.06)"}}>
            <div style={{fontSize:20,fontWeight:800}}>{data.subjects.length}</div>
            <div style={{fontSize:11,color:"var(--muted)"}}>Subjects</div>
          </div>
          <div style={{padding:12,borderRadius:16,background:"rgba(255,255,255,0.06)"}}>
            <div style={{fontSize:20,fontWeight:800}}>{data.jeeChecklist.filter(j=>j.done).length}</div>
            <div style={{fontSize:11,color:"var(--muted)"}}>JEE Done</div>
          </div>
          <div style={{padding:12,borderRadius:16,background:"rgba(255,255,255,0.06)"}}>
            <div style={{fontSize:20,fontWeight:800}}>{data.goals.length}</div>
            <div style={{fontSize:11,color:"var(--muted)"}}>Goals</div>
          </div>
        </div>
        <div style={{padding:"14px 20px",borderRadius:16,background:"linear-gradient(135deg,rgba(102,126,234,0.15),rgba(240,147,251,0.15))",border:"1px solid rgba(255,255,255,0.12)"}}>
          <div style={{fontSize:14,fontWeight:600,marginBottom:4}}>✨ Certified Diploma Engineer in Making</div>
          <div style={{fontSize:12,color:"var(--muted)"}}>Target: IIT Bombay · NIT Trichy · JEE 2028</div>
        </div>
      </div>
    </div>
  );
}

function ExtraChapter({ data, update, chapterId }: { data: AppData; update: (fn:(d:AppData)=>AppData)=>void; chapterId: string }) {
  const ch = data.chapters.find(c => c.id === chapterId);
  return (
    <div className="chapter" style={{position:"relative",overflow:"hidden"}}>
      <div className="bg-grad" style={{background:"linear-gradient(135deg,#0a0a1a 0%,#1a1a3e 50%,#0a1a2e 100%)"}}/>
      <div className="glass" style={{textAlign:"center"}}>
        <div style={{fontSize:48,marginBottom:12}}>📝</div>
        <h3 style={{fontSize:20,fontWeight:700,marginBottom:8}}>{ch?.title || "Extra Page"}</h3>
        <p className="desc mb-16">This page is ready for your content. Add notes, plans, or anything here.</p>
        <textarea
          value={data.extraNotes}
          onChange={e => update(d => ({...d, extraNotes: e.target.value}))}
          placeholder="Write your notes here..."
          style={{width:"100%",minHeight:120,padding:14,borderRadius:14,background:"rgba(255,255,255,0.05)",border:"1px solid rgba(255,255,255,0.1)",color:"#fff",fontFamily:"inherit",fontSize:14,resize:"vertical",outline:"none"}}
        />
      </div>
    </div>
  );
}

/* ================= SHARED COMPONENTS ================= */
function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div style={{display:"flex",justifyContent:"space-between",padding:"6px 0",borderBottom:"1px solid rgba(255,255,255,0.04)"}}>
      <span style={{fontSize:13,color:"var(--muted)"}}>{label}</span>
      <span style={{fontSize:13,fontWeight:500,textAlign:"right",maxWidth:"60%"}}>{value}</span>
    </div>
  );
}

function StatBox({ label, value, emoji }: { label:string; value:string; emoji:string }) {
  return (
    <div style={{padding:14,borderRadius:16,background:"rgba(255,255,255,0.04)",border:"1px solid rgba(255,255,255,0.06)",textAlign:"center"}}>
      <div style={{fontSize:24,marginBottom:4}}>{emoji}</div>
      <div style={{fontSize:16,fontWeight:700}}>{value}</div>
      <div style={{fontSize:11,color:"var(--muted)"}}>{label}</div>
    </div>
  );
}

/* ================= EDIT MODALS ================= */
function ProfileEditModal({ data, update, open, onClose }: { data:AppData; update:(fn:(d:AppData)=>AppData)=>void; open:boolean; onClose:()=>void }) {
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
    { key:"photoUrl", label:"Photo URL (paste image link)" },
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
      <h3 style={{fontSize:18,fontWeight:700,marginBottom:16}}>✏️ Edit Profile</h3>
      {fields.map(f => (
        <div key={f.key}>
          <label style={{fontSize:12,color:"var(--muted)",marginBottom:4,display:"block"}}>{f.label}</label>
          {f.type === "textarea" ? (
            <textarea value={String(form[f.key]||"")} onChange={e => setForm({...form, [f.key]: e.target.value})}/>
          ) : (
            <input type={f.type||"text"} value={String(form[f.key]||"")} onChange={e => setForm({...form, [f.key]: e.target.value})}/>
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

function AboutEditModal({ data, update, open, onClose }: { data:AppData; update:(fn:(d:AppData)=>AppData)=>void; open:boolean; onClose:()=>void }) {
  return <ProfileEditModal data={data} update={update} open={open} onClose={onClose}/>;
}

function CollegeEditModal({ data, update, open, onClose }: { data:AppData; update:(fn:(d:AppData)=>AppData)=>void; open:boolean; onClose:()=>void }) {
  const [form, setForm] = useState(data.profile);
  useEffect(() => { if(open) setForm(data.profile); }, [open, data.profile]);
  if(!open) return null;
  return (
    <Modal open={open} onClose={onClose}>
      <h3 style={{fontSize:18,fontWeight:700,marginBottom:16}}>🏛️ Edit College Info</h3>
      {[
        {key:"collegeName",label:"College Name"},
        {key:"department",label:"Department"},
        {key:"course",label:"Course"},
        {key:"semester",label:"Semester"},
        {key:"session",label:"Session"},
        {key:"admissionYear",label:"Admission Year"},
        {key:"rollNumber",label:"Roll Number"},
        {key:"address",label:"Address"},
      ].map(f => (
        <div key={f.key}>
          <label style={{fontSize:12,color:"var(--muted)",marginBottom:4,display:"block"}}>{f.label}</label>
          <input value={String((form as any)[f.key]||"")} onChange={e=>setForm({...form,[f.key]:e.target.value})}/>
        </div>
      ))}
      <div style={{display:"flex",gap:8,marginTop:8}}>
        <button className="btn btn-primary" onClick={()=>{update(d=>({...d,profile:form}));onClose();}}>Save</button>
        <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
      </div>
    </Modal>
  );
}

function TeachersEditModal({ data, update, open, onClose }: { data:AppData; update:(fn:(d:AppData)=>AppData)=>void; open:boolean; onClose:()=>void }) {
  const [teachers, setTeachers] = useState<Teacher[]>(data.teachers);
  useEffect(()=>{if(open)setTeachers(data.teachers);},[open,data.teachers]);
  if(!open) return null;
  return (
    <Modal open={open} onClose={onClose}>
      <h3 style={{fontSize:18,fontWeight:700,marginBottom:16}}>👨‍🏫 Edit Teachers</h3>
      {teachers.map((t,i) => (
        <div key={i} style={{marginBottom:12,padding:12,borderRadius:12,background:"rgba(255,255,255,0.04)"}}>
          <input placeholder="Name" value={t.name} onChange={e=>{const a=[...teachers];a[i]={...a[i],name:e.target.value};setTeachers(a);}}/>
          <div style={{display:"flex",gap:6}}>
            <input placeholder="Designation" value={t.designation} onChange={e=>{const a=[...teachers];a[i]={...a[i],designation:e.target.value};setTeachers(a);}} style={{flex:1}}/>
            <input placeholder="Qualification" value={t.qualification} onChange={e=>{const a=[...teachers];a[i]={...a[i],qualification:e.target.value};setTeachers(a);}} style={{flex:1}}/>
          </div>
          <select value={t.type} onChange={e=>{const a=[...teachers];a[i]={...a[i],type:e.target.value};setTeachers(a);}}>
            <option value="Regular">Regular</option><option value="Contract">Contract</option>
          </select>
          <button className="btn btn-danger btn-sm" onClick={()=>setTeachers(teachers.filter((_,j)=>j!==i))}>Remove</button>
        </div>
      ))}
      <button className="btn btn-ghost btn-sm" onClick={()=>setTeachers([...teachers,{name:"",designation:"",qualification:"",type:"Regular"}])}>+ Add Teacher</button>
      <div style={{display:"flex",gap:8,marginTop:12}}>
        <button className="btn btn-primary" onClick={()=>{update(d=>({...d,teachers}));onClose();}}>Save</button>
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
      <h3 style={{fontSize:18,fontWeight:700,marginBottom:16}}>📚 Edit Subjects</h3>
      {subjects.map((s,i) => (
        <div key={s.id} style={{marginBottom:12,padding:12,borderRadius:12,background:"rgba(255,255,255,0.04)"}}>
          <input placeholder="Subject Name" value={s.name} onChange={e=>{const a=[...subjects];a[i]={...a[i],name:e.target.value};setSubjects(a);}}/>
          <div style={{display:"flex",gap:6}}>
            <input placeholder="Code" value={s.code} onChange={e=>{const a=[...subjects];a[i]={...a[i],code:e.target.value};setSubjects(a);}} style={{flex:1}}/>
          </div>
          <div style={{display:"flex",gap:6}}>
            <input placeholder="Present" type="number" value={s.attendance.present} onChange={e=>{const a=[...subjects];a[i]={...a[i],attendance:{...a[i].attendance,present:Number(e.target.value)}};setSubjects(a);}} style={{flex:1}}/>
            <input placeholder="Total" type="number" value={s.attendance.total} onChange={e=>{const a=[...subjects];a[i]={...a[i],attendance:{...a[i].attendance,total:Number(e.target.value)}};setSubjects(a);}} style={{flex:1}}/>
          </div>
          <div style={{display:"flex",gap:6}}>
            <input placeholder="Internal Marks" type="number" value={s.marks.internal} onChange={e=>{const a=[...subjects];a[i]={...a[i],marks:{...a[i].marks,internal:Number(e.target.value)}};setSubjects(a);}} style={{flex:1}}/>
            <input placeholder="External Marks" type="number" value={s.marks.external} onChange={e=>{const a=[...subjects];a[i]={...a[i],marks:{...a[i].marks,external:Number(e.target.value)}};setSubjects(a);}} style={{flex:1}}/>
            <input placeholder="Max" type="number" value={s.marks.max} onChange={e=>{const a=[...subjects];a[i]={...a[i],marks:{...a[i].marks,max:Number(e.target.value)}};setSubjects(a);}} style={{flex:1}}/>
          </div>
          <button className="btn btn-danger btn-sm" onClick={()=>setSubjects(subjects.filter(x=>x.id!==s.id))}>Remove</button>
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
      <h3 style={{fontSize:18,fontWeight:700,marginBottom:16}}>🏆 Edit Goals</h3>
      {goals.map((g,i) => (
        <div key={g.id} style={{marginBottom:12,padding:12,borderRadius:12,background:"rgba(255,255,255,0.04)"}}>
          <div style={{display:"flex",gap:6}}>
            <input placeholder="Icon (emoji)" value={g.icon} onChange={e=>{const a=[...goals];a[i]={...a[i],icon:e.target.value};setGoals(a);}} style={{width:60}}/>
            <input placeholder="Title" value={g.title} onChange={e=>{const a=[...goals];a[i]={...a[i],title:e.target.value};setGoals(a);}} style={{flex:1}}/>
          </div>
          <textarea placeholder="Description" value={g.description} onChange={e=>{const a=[...goals];a[i]={...a[i],description:e.target.value};setGoals(a);}}/>
          <div style={{display:"flex",gap:6}}>
            <input placeholder="Target Year" value={g.targetYear} onChange={e=>{const a=[...goals];a[i]={...a[i],targetYear:e.target.value};setGoals(a);}} style={{flex:1}}/>
            <input placeholder="Progress %" type="number" min={0} max={100} value={g.progress} onChange={e=>{const a=[...goals];a[i]={...a[i],progress:Number(e.target.value)};setGoals(a);}} style={{flex:1}}/>
          </div>
          <button className="btn btn-danger btn-sm" onClick={()=>setGoals(goals.filter(x=>x.id!==g.id))}>Remove</button>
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

function InternshipEditModal({ data, update, open, onClose }: { data:AppData; update:(fn:(d:AppData)=>AppData)=>void; open:boolean; onClose:()=>void }) {
  const [form, setForm] = useState(data.internship);
  useEffect(()=>{if(open)setForm(data.internship);},[open,data.internship]);
  if(!open) return null;
  return (
    <Modal open={open} onClose={onClose}>
      <h3 style={{fontSize:18,fontWeight:700,marginBottom:16}}>💼 Edit Internship</h3>
      {[
        {key:"company",label:"Company Name"},
        {key:"role",label:"Role"},
        {key:"duration",label:"Duration"},
        {key:"startDate",label:"Start Date",type:"date"},
        {key:"status",label:"Status"},
      ].map(f => (
        <div key={f.key}>
          <label style={{fontSize:12,color:"var(--muted)",marginBottom:4,display:"block"}}>{f.label}</label>
          <input type={(f as any).type||"text"} value={String((form as any)[f.key]||"")} onChange={e=>setForm({...form,[f.key]:e.target.value})}/>
        </div>
      ))}
      <label style={{fontSize:12,color:"var(--muted)",marginBottom:4,display:"block"}}>Notes</label>
      <textarea value={form.notes} onChange={e=>setForm({...form,notes:e.target.value})}/>
      <div style={{display:"flex",gap:8,marginTop:8}}>
        <button className="btn btn-primary" onClick={()=>{update(d=>({...d,internship:form}));onClose();}}>Save</button>
        <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
      </div>
    </Modal>
  );
}

function ChineseEditModal({ data, update, open, onClose }: { data:AppData; update:(fn:(d:AppData)=>AppData)=>void; open:boolean; onClose:()=>void }) {
  const [form, setForm] = useState(data.chinese);
  useEffect(()=>{if(open)setForm(data.chinese);},[open,data.chinese]);
  if(!open) return null;
  return (
    <Modal open={open} onClose={onClose}>
      <h3 style={{fontSize:18,fontWeight:700,marginBottom:16}}>🇨🇳 Edit Chinese Progress</h3>
      <label style={{fontSize:12,color:"var(--muted)",marginBottom:4,display:"block"}}>Level</label>
      <select value={form.level} onChange={e=>setForm({...form,level:e.target.value})} style={{marginBottom:12}}>
        <option>Beginner</option><option>Elementary</option><option>Intermediate</option><option>Advanced</option>
      </select>
      <label style={{fontSize:12,color:"var(--muted)",marginBottom:4,display:"block"}}>Progress %</label>
      <input type="number" min={0} max={100} value={form.progress} onChange={e=>setForm({...form,progress:Number(e.target.value)})}/>
      <label style={{fontSize:12,color:"var(--muted)",marginBottom:4,display:"block"}}>Goals</label>
      <textarea value={form.goals} onChange={e=>setForm({...form,goals:e.target.value})}/>
      <div style={{display:"flex",gap:8,marginTop:8}}>
        <button className="btn btn-primary" onClick={()=>{update(d=>({...d,chinese:form}));onClose();}}>Save</button>
        <button className="btn btn-ghost" onClick={onClose}>Cancel</button>
      </div>
    </Modal>
  );
}
