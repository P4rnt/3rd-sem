import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AppShell } from "@/components/app-shell";
import { trackArt, Squiggle } from "@/components/track-art";
import {
  countChapters,
  kindLabel,
  learnHref,
  resolvePath,
  type TreeNode,
} from "@/lib/curriculum";
import { trackById, tracks } from "@/lib/curriculum-data";
import { sitePath } from "@/lib/site-path";
import { ArrowLeft, ArrowRight, ChevronRight, Layers } from "lucide-react";
import { UnitProgressPanel } from "@/components/unit-progress-panel";

type Params = { track: string; path?: string[] };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  const params: Params[] = [];
  const walk = (trackId: string, node: TreeNode, trail: string[]) => {
    params.push({ track: trackId, path: trail });
    for (const child of node.children ?? []) {
      walk(trackId, child, [...trail, child.id]);
    }
  };
  for (const track of tracks) walk(track.id, track.root, []);
  // Optional catch-all: the track root uses an empty path array.
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { track: trackId, path = [] } = await params;
  const track = trackById(trackId);
  if (!track) return {};
  const chain = resolvePath(track, path);
  if (!chain) return {};
  const node = chain[chain.length - 1].node;
  return {
    title: `${node.label} · ${track.label} · 3rd-sem`,
    robots: node.status === "planned" ? { index: false, follow: true } : undefined,
  };
}

export default async function LearnNodePage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { track: trackId, path = [] } = await params;
  const track = trackById(trackId);
  if (!track) notFound();

  const chain = resolvePath(track, path);
  if (!chain) notFound();

  const node = chain[chain.length - 1].node;
  const parent = chain.length > 1 ? chain[chain.length - 2] : null;
  const Art = trackArt[track.id];
  const coverage = countChapters(node);
  const children = node.children ?? [];
  const siblings = parent?.node.children ?? [];
  const index = siblings.findIndex((item) => item.id === node.id);
  const prev = index > 0 ? siblings[index - 1] : null;
  const next = index >= 0 && index < siblings.length - 1 ? siblings[index + 1] : null;

  return (
    <AppShell demo>
      <main className="sx-content">
        <nav className="sx-crumbs" aria-label="Breadcrumb">
          <a href={sitePath("/learn")}>Learn</a>
          <span aria-hidden>/</span>
          <a href={sitePath(learnHref(track.id, []))}>{track.label}</a>
          {chain.slice(1).map((crumb, i) => (
            <span key={crumb.node.id} style={{ display: "contents" }}>
              <span aria-hidden>/</span>
              {i === chain.length - 2 ? (
                <span aria-current="page">{crumb.node.label}</span>
              ) : (
                <a href={sitePath(learnHref(track.id, crumb.path))}>
                  {crumb.node.label}
                </a>
              )}
            </span>
          ))}
        </nav>

        <section className="sx-node-head">
          <div>
            <p className="sx-kicker">
              <b>{kindLabel[node.kind].toUpperCase()}</b>
              {node.meta?.code ? ` · CODE ${node.meta.code}` : ""}
              {node.meta?.order ? ` · #${node.meta.order}` : ""}
            </p>
            <h1 className="sx-display" style={{ fontSize: "clamp(30px,4.4vw,48px)" }}>
              {node.label}
            </h1>
            <div className="sx-node-badges">
              <span
                className={`sx-pill ${node.status === "live" ? "sx-pill--live" : "sx-pill--planned"}`}
              >
                {node.status === "live" ? "Live" : "Planned"}
              </span>
              {node.meta?.assessment && (
                <span className="sx-pill">{node.meta.assessment}</span>
              )}
              {coverage.total > 0 && (
                <span className="sx-pill">
                  <Layers size={11} /> {coverage.live}/{coverage.total} units
                </span>
              )}
            </div>
            {node.meta?.note && <p className="sx-lede">{node.meta.note}</p>}
            <Squiggle className="sx-squiggle" />
          </div>
          <div className="sx-node-art" aria-hidden="true">
            <Art />
          </div>
        </section>

        {node.status === "planned" ? (
          <div className="sx-note sx-section" style={{ marginTop: 22 }}>
            <span>
              <b>Yeh track abhi planned hai.</b> Structure ready hai, lekin
              lessons, quizzes aur flashcards publish nahi hue. Jab content
              aayega, isi page par dikhega — koi placeholder content nahi
              dikhaya ja raha.
            </span>
          </div>
        ) : null}

        {children.length > 0 && (
          <section className="sx-section" aria-labelledby="children-title">
            <div className="sx-section-head">
              <div>
                <p className="sx-kicker">
                  {children.length} {kindLabel[children[0].kind].toUpperCase()}
                  {children.length === 1 ? "" : "S"}
                </p>
                <h2 className="sx-h2" id="children-title">
                  {node.kind === "subject" ? "Units in this course" : "Next step"}
                </h2>
              </div>
            </div>

            {node.kind === "subject" ? (
              <div className="sx-grid sx-grid--2">
                {children.map((child) => (
                  <a
                    key={child.id}
                    className="sx-card sx-card--flat sx-unit-card"
                    href={sitePath(learnHref(track.id, [...path, child.id]))}
                  >
                    <span className="sx-unit-num">
                      {String(child.meta?.order ?? 0).padStart(2, "0")}
                    </span>
                    <span>
                      <span className="sx-row-title">{child.label}</span>
                      <span className="sx-row-sub">{child.meta?.note}</span>
                    </span>
                    <span
                      className={`sx-pill ${child.status === "live" ? "sx-pill--live" : "sx-pill--planned"}`}
                    >
                      {child.status === "live" ? "Map" : "Planned"}
                    </span>
                  </a>
                ))}
              </div>
            ) : (
              <div className="sx-list sx-card sx-card--flat">
                {children.map((child) => {
                  const childCoverage = countChapters(child);
                  return (
                    <a
                      key={child.id}
                      className="sx-row"
                      href={sitePath(learnHref(track.id, [...path, child.id]))}
                    >
                      <span
                        className={`sx-bullet ${child.status === "live" ? "is-live" : ""}`}
                        aria-hidden
                      />
                      <span className="sx-row-title">
                        {child.label}
                        <span className="sx-row-sub">
                          {kindLabel[child.kind]}
                          {child.meta?.note ? ` · ${child.meta.note}` : ""}
                          {childCoverage.total > 0
                            ? ` · ${childCoverage.live}/${childCoverage.total} units live`
                            : ""}
                        </span>
                      </span>
                      <span
                        className={`sx-pill ${child.status === "live" ? "sx-pill--live" : "sx-pill--planned"}`}
                      >
                        {child.status === "live" ? "Live" : "Planned"}
                      </span>
                      <ChevronRight size={16} aria-hidden />
                    </a>
                  );
                })}
              </div>
            )}
          </section>
        )}

        {children.length === 0 && (
          <section className="sx-grid sx-grid--dash sx-section">
            <UnitProgressPanel
              track={track.id}
              subjectKey={path.length >= 2 ? path[path.length - 2] : path[0]}
              unitKey={node.id}
              unitLabel={node.label}
            />
          </section>
        )}

        {children.length === 0 && (
          <section className="sx-grid sx-grid--dash sx-section">
            <div className="sx-card sx-card--lilac">
              <p className="sx-kicker">THIS UNIT</p>
              <h2 className="sx-h2">Content pending</h2>
              <p className="sx-lede">
                Unit heading source PDF se verify hui hai. Lesson, notes,
                flashcards aur quiz teacher-authored ya approved reference
                material ke baad hi publish honge — AI-generated content ship
                nahi karte.
              </p>
              <div className="sx-chips">
                <a className="sx-btn sx-btn--sm" href={sitePath("/practice")}>
                  Practice (placeholder)
                </a>
                <a
                  className="sx-btn sx-btn--sm sx-btn--ghost"
                  href={sitePath("/about/sources-and-review")}
                >
                  Source notes
                </a>
              </div>
            </div>
            <div className="sx-card">
              <p className="sx-kicker">READY WHEN PUBLISHED</p>
              <h2 className="sx-h2" style={{ fontSize: 22 }}>
                What this unit will hold
              </h2>
              <ul className="sx-checklist">
                <li>Learning objectives and key concepts</li>
                <li>Concept lecture or one-shot video</li>
                <li>Notes and formula sheet</li>
                <li>Flashcards with spaced repetition</li>
                <li>Topic quiz and PYQ set</li>
                <li>Common mistakes and revision sheet</li>
              </ul>
            </div>
          </section>
        )}

        <nav className="sx-pager" aria-label="Sibling navigation">
          {prev ? (
            <a
              className="sx-btn sx-btn--ghost"
              href={sitePath(learnHref(track.id, [...path.slice(0, -1), prev.id]))}
            >
              <ArrowLeft size={15} /> {prev.label}
            </a>
          ) : (
            <span />
          )}
          {parent && (
            <a
              className="sx-btn sx-btn--ghost"
              href={sitePath(learnHref(track.id, parent.path))}
            >
              Up: {parent.node.label}
            </a>
          )}
          {next ? (
            <a
              className="sx-btn"
              href={sitePath(learnHref(track.id, [...path.slice(0, -1), next.id]))}
            >
              {next.label} <ArrowRight size={15} />
            </a>
          ) : (
            <span />
          )}
        </nav>
      </main>
    </AppShell>
  );
}
