import type { Metadata } from "next";
import { AppShell } from "@/components/app-shell";
import { PageHero } from "@/components/page-hero";
import { StudentsGroup } from "@/components/illustrations";
import { trackArt, Squiggle } from "@/components/track-art";
import { countChapters, type Track } from "@/lib/curriculum";
import { tracks } from "@/lib/curriculum-data";
import { sitePath } from "@/lib/site-path";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Learn · every track in one place · 3rd-sem",
  description:
    "Diploma, school boards, JEE and NEET study paths. Unit maps are live for SBTE Bihar Mechanical Semester III; other tracks are planned.",
};

const statusCopy: Record<string, string> = {
  live: "Live now",
  planned: "Planned",
};

function TrackCard({ track }: { track: Track }) {
  const Art = trackArt[track.id];
  const { live, total } = countChapters(track.root);
  const isLive = live > 0;

  return (
    <a
      className={`sx-card sx-track-card sx-card--${track.accent}`}
      href={sitePath(`/learn/${track.id}`)}
    >
      <div className="sx-track-art">
        <Art title={`${track.label} illustration`} />
      </div>
      <div>
        <span
          className={`sx-pill ${isLive ? "sx-pill--live" : "sx-pill--planned"}`}
        >
          {isLive ? statusCopy.live : statusCopy.planned}
        </span>
        <h2 className="sx-h2" style={{ marginTop: 10 }}>
          {track.label}
        </h2>
        <p className="sx-lede" style={{ margin: 0, fontSize: 14 }}>
          {track.tagline}
        </p>
        <p className="sx-row-sub" style={{ marginTop: 12 }}>
          {isLive
            ? `${live} unit maps published${total > live ? ` · ${total - live} more planned` : ""}`
            : "Structure only — no chapter content published yet"}
        </p>
      </div>
      <span className="sx-track-go">
        <ArrowUpRight size={18} aria-hidden />
      </span>
    </a>
  );
}

export default function LearnIndexPage() {
  const liveUnits = tracks.reduce(
    (sum, track) => sum + countChapters(track.root).live,
    0,
  );

  return (
    <AppShell demo>
      <main className="sx-content">
        <PageHero
          kicker={
            <>
              <b>LEARN</b> · 1 LIVE TRACK · 3 PLANNED
            </>
          }
          title="Apni class ya exam"
          highlight="chunein"
          lede="Chaar tracks, ek hi navigation. Diploma mein Semester III ke 36 unit maps live hain. School boards, JEE aur NEET ka structure ready hai."
          art={<StudentsGroup title="A group of students" />}
          tint="lilac"
        />
<Squiggle className="sx-squiggle" />

        <div className="sx-grid sx-grid--2 sx-track-grid">
          {tracks.map((track) => (
            <TrackCard key={track.id} track={track} />
          ))}
        </div>

        <section className="sx-card sx-card--flat sx-section" style={{ marginTop: 30 }}>
          <p className="sx-kicker">HOW THE TREE WORKS</p>
          <h2 className="sx-h2">Ek hi rasta, har track ke liye</h2>
          <ol
            className="sx-flow"
            aria-label="Curriculum hierarchy"
          >
            {[
              ["01", "State / Board", "Kahan se padh rahe ho"],
              ["02", "Programme", "Branch ya stream"],
              ["03", "Semester / Class", "Aapka current stage"],
              ["04", "Subject", "Paper ya course"],
              ["05", "Unit / Chapter", "Sabse chhota padhne ka block"],
            ].map(([num, title, sub]) => (
              <li key={num}>
                <span className="sx-num">{num}</span>
                <b>{title}</b>
                <small>{sub}</small>
              </li>
            ))}
          </ol>
        </section>
      </main>
    </AppShell>
  );
}
