import { ExternalLink, ShieldCheck } from "lucide-react";
import { PublicFooter, PublicHeader } from "@/components/public-shell";
import { publicPageMetadata } from "@/lib/seo";
import { learningReferences } from "@/lib/references";
import { sitePath } from "@/lib/site-path";

export const metadata = publicPageMetadata(
  "Sources & review approach",
  "How 3rd-sem links to sources, records rights status, and reviews learning material before publication.",
  "/about/sources-and-review/",
);

export default function SourcesAndReviewPage() {
  return (
    <div className="public-page">
      <a className="skip-link" href="#sources-main">
        Skip to content
      </a>
      <PublicHeader />
      <main className="public-main sources-main" id="sources-main">
        <nav className="public-breadcrumbs" aria-label="Breadcrumb">
          <a href={sitePath("/")}>Home</a>
          <span aria-hidden="true">/</span>
          <span>Sources &amp; review</span>
        </nav>
        <header className="sources-intro">
          <p className="public-eyebrow">OPEN REFERENCES · ITEM-LEVEL RIGHTS</p>
          <h1>
            Sources guide the map.
            <br />
            <span>People approve the lessons.</span>
          </h1>
          <p className="public-lede">
            A public link is not permission to copy, adapt, translate, or
            redistribute its contents. We link to original sources and record
            what still needs review.
          </p>
        </header>
        <section className="source-policy-panel" aria-label="Review policy">
          <ShieldCheck size={22} />
          <div>
            <strong>Lesson content is not published from links alone.</strong>
            <p>
              Material must be human-authored or individually authorized, have
              its rights documented, and receive subject-expert review.
              Third-party textbooks, videos, slides, examples, questions, and
              answers are not reproduced without item-specific rights.
            </p>
          </div>
        </section>
        <div className="source-status-legend" aria-label="Rights status legend">
          <span>
            <i className="status-link-only" /> Link only
          </span>
          <span>
            <i className="status-rights-check" /> Item-level rights check
            required
          </span>
        </div>
        <div className="public-source-grid">
          {learningReferences.map((reference) => (
            <article className="public-source-card" key={reference.url}>
              <div className="public-source-card-top">
                <span className="public-eyebrow">{reference.kind}</span>
                <span className={`reference-rights ${reference.status}`}>
                  {reference.status === "link-only"
                    ? "Link only"
                    : "Rights check"}
                </span>
              </div>
              <h2>{reference.title}</h2>
              <p className="public-source-org">{reference.organization}</p>
              <p>{reference.note}</p>
              {reference.courseCodes && (
                <small>
                  Related course codes: {reference.courseCodes.join(", ")}
                </small>
              )}
              <a href={reference.url} target="_blank" rel="noreferrer">
                Open original source <ExternalLink size={14} />
              </a>
            </article>
          ))}
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}
