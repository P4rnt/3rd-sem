import type { Metadata } from "next";
import { AppShell } from "@/components/app-shell";
import { sitePath } from "@/lib/site-path";
import { MessageCircleQuestion, Users, ShieldCheck, Mic } from "lucide-react";

export const metadata = {
  title: "Community · 3rd-sem",
  description:
    "Doubt corner, study buddies and peer groups. Planned for the growth phase; nothing is open for posts in this build.",
};

const modules = [
  {
    icon: MessageCircleQuestion,
    title: "Doubt corner",
    sub: "Subject and unit tags, image or voice attachments, accepted answers from teachers or peers.",
    accent: "sx-card--butter",
  },
  {
    icon: Users,
    title: "Study buddies",
    sub: "Shared timer, shared goal and an optional after-session chat.",
    accent: "sx-card--sage",
  },
  {
    icon: Mic,
    title: "Peer voice notes",
    sub: "Short audio explanations recorded on a phone, moderated before display.",
    accent: "sx-card--sky",
  },
];

export default function CommunityPage() {
  return (
    <AppShell demo>
      <main className="sx-content">
        <p className="sx-kicker">
          <b>COMMUNITY</b> · NOT OPEN · MODERATION FIRST
        </p>
        <h1 className="sx-display">
          Saath padho, <span className="sx-hl">safe</span> raho
        </h1>
        <p className="sx-lede">
          Community feature verified moderation, reporting aur a clear code of
          conduct ke bina open nahi karenge. Tab tak yahan sirf design aur rules
          dikh rahe hain.
        </p>

        <div className="sx-grid sx-grid--3 sx-section">
          {modules.map((item) => (
            <div key={item.title} className={`sx-card ${item.accent}`}>
              <item.icon size={24} aria-hidden />
              <h2 className="sx-h2" style={{ fontSize: 22, marginTop: 12 }}>
                {item.title}
              </h2>
              <p className="sx-lede" style={{ fontSize: 14 }}>
                {item.sub}
              </p>
              <span className="sx-pill sx-pill--planned">Planned</span>
            </div>
          ))}
        </div>

        <div className="sx-grid sx-grid--dash">
          <section className="sx-card sx-section">
            <p className="sx-kicker">BEFORE ANY POST IS ALLOWED</p>
            <h2 className="sx-h2">Community safety checklist</h2>
            <ul className="sx-checklist">
              <li>Report and block on every post and comment</li>
              <li>Human review queue for first-time posters</li>
              <li>No public phone, email or institution ID</li>
              <li>Age-aware defaults and guardian consent</li>
              <li>Zero-tolerance rules for harassment and spam</li>
              <li>Retention policy for deleted content</li>
            </ul>
            <a
              className="sx-btn sx-btn--sm"
              href={sitePath("/privacy")}
              style={{ marginTop: 14 }}
            >
              <ShieldCheck size={14} /> Privacy commitments
            </a>
          </section>

          <aside className="sx-card sx-card--lilac sx-section">
            <p className="sx-kicker">ROADMAP</p>
            <h2 className="sx-h2" style={{ fontSize: 22 }}>
              Phase 3, not Phase 1
            </h2>
            <p className="sx-lede" style={{ fontSize: 14 }}>
              Pehle content, quizzes aur progress solid honge. Uske baad
              community — warna platform ek khaali forum ban jayega.
            </p>
            <div className="sx-list">
              {[
                ["Pilot", "Feedback through the contact form"],
                ["Public beta", "Read-only announcements"],
                ["Growth", "Doubt corner + study rooms"],
              ].map(([phase, state], index) => (
                <div className="sx-row" key={phase}>
                  <span className="sx-bullet" aria-hidden style={index === 0 ? { background: "var(--sage)" } : undefined} />
                  <span className="sx-row-title">
                    {phase}
                    <span className="sx-row-sub">{state}</span>
                  </span>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </main>
    </AppShell>
  );
}
