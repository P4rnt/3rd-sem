"use client";

import { useEffect, useState, useRef } from "react";

// ========== DATA ==========
const stats = {
  hoursCoded: 1247,
  projectsShipped: 23,
  cupsOfCoffee: 1892,
  commitsMade: 3421,
  linesOfCode: 284500,
  bugsFixed: 847,
  meetingsAttended: 156,
  starsEarned: 512,
};

const topLanguages = [
  { name: "TypeScript", pct: 38, color: "#3178c6" },
  { name: "Python", pct: 24, color: "#3572A5" },
  { name: "Go", pct: 16, color: "#00ADD8" },
  { name: "Rust", pct: 12, color: "#dea584" },
  { name: "Others", pct: 10, color: "#667eea" },
];

const topTracks = [
  { emoji: "🚀", name: "Launched SaaS MVP", detail: "March 14" },
  { emoji: "🏆", name: "Open Source Contributor", detail: "50+ PRs merged" },
  { emoji: "🎓", name: "Learned Rust", detail: "3 side projects" },
  { emoji: "💡", name: "Hackathon Winner", detail: "2nd place — AI Track" },
  { emoji: "📝", name: "Wrote 42 Blog Posts", detail: "12k+ readers" },
];

const monthlyActivity = [
  3, 4, 2, 4, 4, 3, 4, 4, 3, 2, 4, 4,
  4, 3, 4, 4, 3, 4, 4, 4, 3, 2, 3, 4,
  4, 4, 3, 4, 4, 4, 4, 3, 4, 4, 3, 4,
  4, 4, 4, 3, 4, 4, 4, 4, 3, 3, 4, 4,
];

const achievements = [
  { icon: "🔥", title: "Streak Master", desc: "120-day coding streak" },
  { icon: "⚡", title: "Speed Demon", desc: "Shipped 5 features in a week" },
  { icon: "🌍", title: "Global Impact", desc: "Users from 40+ countries" },
  { icon: "🎯", title: "Goal Crusher", desc: "Hit all 12 monthly targets" },
];

// ========== COMPONENTS ==========

function ProgressRing({ value, max, color, size = 140 }: { value: number; max: number; color: string; size?: number }) {
  const r = (size - 16) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (value / max) * circ;
  return (
    <div className="progress-ring" style={{ width: size, height: size }}>
      <svg width={size} height={size}>
        <circle className="bg" cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth="8" />
        <circle className="fg" cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth="8" stroke={color} strokeDasharray={circ} strokeDashoffset={offset} />
      </svg>
    </div>
  );
}

function AnimatedNumber({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [n, setN] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    let start = 0;
    const dur = 1500;
    const t0 = performance.now();
    const step = (t: number) => {
      const p = Math.min((t - t0) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.floor(eased * target));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target]);
  const display = n >= 1000 ? `${(n / 1000).toFixed(1)}k` : n.toString();
  return <span ref={ref} className="stat-number">{display}{suffix}</span>;
}

function Confetti() {
  const colors = ["#667eea", "#f093fb", "#00f2fe", "#fee140", "#fa709a", "#38ef7d"];
  return (
    <>
      {Array.from({ length: 30 }).map((_, i) => (
        <div
          key={i}
          className="confetti-piece"
          style={{
            left: `${Math.random() * 100}%`,
            background: colors[i % colors.length],
            borderRadius: Math.random() > 0.5 ? "50%" : "2px",
            animationDuration: `${2 + Math.random() * 3}s`,
            animationDelay: `${Math.random() * 2}s`,
            width: `${6 + Math.random() * 8}px`,
            height: `${6 + Math.random() * 8}px`,
          }}
        />
      ))}
    </>
  );
}

// ========== SECTIONS ==========

function HeroSection() {
  return (
    <div className="snap-section" style={{ position: "relative", overflow: "hidden" }}>
      <div className="bg-animated" />
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />

      <div className="glass-card" style={{ textAlign: "center", maxWidth: 440 }}>
        <div className="card-glow" />
        <div className="fade-up fade-up-d1">
          <div style={{ fontSize: 14, letterSpacing: 3, textTransform: "uppercase", color: "var(--muted)", marginBottom: 16 }}>
            Your Year in Code
          </div>
        </div>
        <div className="fade-up fade-up-d2">
          <h1 style={{ fontSize: 64, fontWeight: 900, lineHeight: 1, marginBottom: 8 }}>
            <span className="gradient-text">2026</span>
          </h1>
        </div>
        <div className="fade-up fade-up-d3">
          <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 16 }}>Wrapped</h2>
        </div>
        <div className="fade-up fade-up-d4">
          <div className="emoji-row" style={{ justifyContent: "center", marginBottom: 24 }}>
            <span>🎉</span><span>✨</span><span>🚀</span><span>💜</span>
          </div>
        </div>
        <div className="fade-up fade-up-d5">
          <p style={{ color: "var(--muted)", fontSize: 16, lineHeight: 1.6 }}>
            Swipe through your highlights, stats, and memories from an incredible year.
          </p>
        </div>
        <div className="stamp">
          <span>Verified<br />2026</span>
        </div>
      </div>

      <div className="scroll-hint">
        <span>Swipe down</span>
        <div className="arrow" />
      </div>
    </div>
  );
}

function CodingHoursSection() {
  return (
    <div className="snap-section" style={{ position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, #0c0c1d 0%, #1a0a2e 50%, #2d1b4e 100%)" }} />
      <div className="orb" style={{ width: 250, height: 250, background: "#667eea", top: "20%", right: "10%", filter: "blur(80px)", opacity: 0.4 }} />

      <div className="glass-card" style={{ textAlign: "center" }}>
        <div style={{ fontSize: 40, marginBottom: 16 }}>💻</div>
        <AnimatedNumber target={stats.hoursCoded} />
        <div className="stat-label">Hours Coded</div>
        <div style={{ marginTop: 20, color: "var(--muted)", fontSize: 14, lineHeight: 1.5 }}>
          That's <strong style={{ color: "#fff" }}>52 full days</strong> of non-stop coding!
        </div>
        <div style={{ marginTop: 20, display: "flex", gap: 8, justifyContent: "center", flexWrap: "wrap" }}>
          <div className="chip">🌙 Night Owl</div>
          <div className="chip">☕ Caffeine Fueled</div>
        </div>
      </div>
    </div>
  );
}

function ProjectsSection() {
  return (
    <div className="snap-section" style={{ position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, #0d1117 0%, #161b22 50%, #1a1040 100%)" }} />
      <div className="orb" style={{ width: 300, height: 300, background: "#f093fb", bottom: "10%", left: "5%", filter: "blur(80px)", opacity: 0.3 }} />

      <div className="glass-card">
        <div style={{ textAlign: "center", marginBottom: 24 }}>
          <div style={{ fontSize: 40, marginBottom: 12 }}>🚀</div>
          <AnimatedNumber target={stats.projectsShipped} />
          <div className="stat-label">Projects Shipped</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {topTracks.map((t, i) => (
            <div key={i} className={`fade-up fade-up-d${i + 1}`} style={{
              display: "flex", alignItems: "center", gap: 12,
              padding: "12px 16px", borderRadius: 16,
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.08)",
            }}>
              <span style={{ fontSize: 24 }}>{t.emoji}</span>
              <div>
                <div style={{ fontSize: 14, fontWeight: 600 }}>{t.name}</div>
                <div style={{ fontSize: 12, color: "var(--muted)" }}>{t.detail}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function LanguagesSection() {
  return (
    <div className="snap-section" style={{ position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, #0a1628 0%, #162447 50%, #1f4068 100%)" }} />
      <div className="orb" style={{ width: 280, height: 280, background: "#4facfe", top: "30%", right: "0%", filter: "blur(80px)", opacity: 0.35 }} />

      <div className="glass-card">
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <div style={{ fontSize: 40, marginBottom: 12 }}>🗣️</div>
          <h3 style={{ fontSize: 22, fontWeight: 700 }}>Top Languages</h3>
          <p style={{ color: "var(--muted)", fontSize: 14, marginTop: 4 }}>Your polyglot year</p>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {topLanguages.map((lang, i) => (
            <div key={i}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                <span style={{ fontSize: 14, fontWeight: 600 }}>{lang.name}</span>
                <span style={{ fontSize: 14, color: "var(--muted)" }}>{lang.pct}%</span>
              </div>
              <div style={{ height: 8, borderRadius: 4, background: "rgba(255,255,255,0.08)", overflow: "hidden" }}>
                <div style={{
                  height: "100%", borderRadius: 4, background: lang.color,
                  width: `${lang.pct}%`, transition: "width 1s ease",
                }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CommitsSection() {
  return (
    <div className="snap-section" style={{ position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, #0a0a0a 0%, #1a0a2e 50%, #0a1a0a 100%)" }} />
      <div className="orb" style={{ width: 260, height: 260, background: "#38ef7d", top: "15%", left: "10%", filter: "blur(80px)", opacity: 0.3 }} />

      <div className="glass-card" style={{ textAlign: "center" }}>
        <div style={{ fontSize: 40, marginBottom: 12 }}>📊</div>
        <AnimatedNumber target={stats.commitsMade} />
        <div className="stat-label">Commits This Year</div>
        <div style={{ marginTop: 8, color: "var(--muted)", fontSize: 13 }}>
          ~9.4 commits per day!
        </div>

        <div style={{ marginTop: 24 }}>
          <div style={{ fontSize: 13, color: "var(--muted)", marginBottom: 12, textAlign: "left" }}>Activity heatmap</div>
          <div className="heatmap">
            {monthlyActivity.map((level, i) => (
              <div key={i} className={`heat-cell l${level}`} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function CoffeeSection() {
  return (
    <div className="snap-section" style={{ position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, #1a0a00 0%, #2d1a0a 50%, #3d2510 100%)" }} />
      <div className="orb" style={{ width: 280, height: 280, background: "#fcb69f", bottom: "20%", right: "5%", filter: "blur(80px)", opacity: 0.35 }} />

      <div className="glass-card" style={{ textAlign: "center" }}>
        <div style={{ fontSize: 64, marginBottom: 16 }}>☕</div>
        <AnimatedNumber target={stats.cupsOfCoffee} />
        <div className="stat-label">Cups of Coffee</div>
        <div style={{ marginTop: 20, display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <div className="chip">≈ 5 cups/day</div>
          <div className="chip">🫀 Still alive</div>
        </div>
        <div style={{ marginTop: 20, color: "var(--muted)", fontSize: 14, lineHeight: 1.5 }}>
          Enough caffeine to power a small rocket 🚀
        </div>
      </div>
    </div>
  );
}

function AchievementsSection() {
  return (
    <div className="snap-section" style={{ position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, #0a001a 0%, #1a0033 50%, #2d004d 100%)" }} />
      <div className="orb" style={{ width: 300, height: 300, background: "#ff00cc", top: "20%", left: "20%", filter: "blur(80px)", opacity: 0.3 }} />

      <div className="glass-card" style={{ maxWidth: 440 }}>
        <div style={{ textAlign: "center", marginBottom: 24 }}>
          <div style={{ fontSize: 40, marginBottom: 12 }}>🏅</div>
          <h3 style={{ fontSize: 22, fontWeight: 700 }}>Achievements Unlocked</h3>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {achievements.map((a, i) => (
            <div key={i} className={`fade-up fade-up-d${i + 1}`} style={{
              padding: 16, borderRadius: 20,
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.1)",
              textAlign: "center",
            }}>
              <div style={{ fontSize: 36, marginBottom: 8 }}>{a.icon}</div>
              <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 4 }}>{a.title}</div>
              <div style={{ fontSize: 11, color: "var(--muted)", lineHeight: 1.4 }}>{a.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function PassportSection() {
  return (
    <div className="snap-section" style={{ position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, #050510 0%, #0a1628 50%, #1a0a2e 100%)" }} />
      <Confetti />
      <div className="orb orb-1" />
      <div className="orb orb-2" />

      <div className="glass-card" style={{ textAlign: "center", maxWidth: 440, border: "1px solid rgba(255,255,255,0.2)" }}>
        <div style={{ fontSize: 14, letterSpacing: 3, textTransform: "uppercase", color: "var(--muted)", marginBottom: 20 }}>
          Builder Passport
        </div>
        <div style={{
          width: 80, height: 80, borderRadius: "50%",
          background: "linear-gradient(135deg, #667eea, #764ba2)",
          margin: "0 auto 16px", display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 36,
        }}>
          👨‍💻
        </div>
        <h3 style={{ fontSize: 22, fontWeight: 800, marginBottom: 4 }}>Builder #2026</h3>
        <p style={{ color: "var(--muted)", fontSize: 14, marginBottom: 24 }}>Full-Stack Dreamer · Open Source Lover</p>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginBottom: 24 }}>
          <div style={{ padding: 12, borderRadius: 16, background: "rgba(255,255,255,0.06)" }}>
            <div style={{ fontSize: 20, fontWeight: 800 }}>{stats.projectsShipped}</div>
            <div style={{ fontSize: 11, color: "var(--muted)" }}>Projects</div>
          </div>
          <div style={{ padding: 12, borderRadius: 16, background: "rgba(255,255,255,0.06)" }}>
            <div style={{ fontSize: 20, fontWeight: 800 }}>{stats.starsEarned}</div>
            <div style={{ fontSize: 11, color: "var(--muted)" }}>Stars</div>
          </div>
          <div style={{ padding: 12, borderRadius: 16, background: "rgba(255,255,255,0.06)" }}>
            <div style={{ fontSize: 20, fontWeight: 800 }}>{stats.bugsFixed}</div>
            <div style={{ fontSize: 11, color: "var(--muted)" }}>Bugs Fixed</div>
          </div>
        </div>

        <div style={{
          padding: "16px 20px", borderRadius: 16,
          background: "linear-gradient(135deg, rgba(102,126,234,0.2), rgba(240,147,251,0.2))",
          border: "1px solid rgba(255,255,255,0.15)",
        }}>
          <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 4 }}>✨ You're a Certified Builder</div>
          <div style={{ fontSize: 12, color: "var(--muted)" }}>Keep building, keep shipping. 2027 is yours.</div>
        </div>
      </div>
    </div>
  );
}

// ========== MAIN PAGE ==========

export default function WrappedPage() {
  return (
    <div className="snap-container">
      <HeroSection />
      <CodingHoursSection />
      <ProjectsSection />
      <LanguagesSection />
      <CommitsSection />
      <CoffeeSection />
      <AchievementsSection />
      <PassportSection />
    </div>
  );
}
