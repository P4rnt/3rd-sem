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
        <section className="public-review-guide" aria-labelledby="review-guide-title">
          <div className="review-guide-intro">
            <p className="public-eyebrow">WHAT WE PROVIDE · WHAT WE CHECK</p>
            <h2 id="review-guide-title">Clear maps. Human review before lessons are published.</h2>
            <p>3rd-sem helps learners find a study path, understand a syllabus outline and follow references back to the original source. A syllabus map is not the same as a complete lesson or official endorsement.</p>
          </div>
          <div className="review-offering-grid">
            <article><span>01 · LIVE NOW</span><h3>Diploma course maps</h3><p>Bihar SBTE Mechanical Semester III pilot: nine course maps, unit headings and original-source links. Coverage and edition limits are stated on the relevant pages.</p></article>
            <article><span>02 · BROWSER TOOL</span><h3>Private syllabus outline</h3><p>PDF text/headings can be inspected in the learner’s browser. Extracted content must be checked against the source; it is not an approved lesson.</p></article>
            <article><span>03 · IN PROGRESS</span><h3>School &amp; entrance paths</h3><p>Class 8–12 and board, JEE Main/Advanced, and NEET UG paths are planned. They must be labelled “planned” until verified material is actually available.</p></article>
            <article><span>04 · LOCAL DEMO</span><h3>Video lesson draft</h3><p>A selected video previews only on the current device in this prototype. It is not uploaded, transcribed, retained or published. Secure contribution needs separate consent, storage and moderation safeguards.</p></article>
          </div>
          <div className="review-process-grid">
            <div><p className="public-eyebrow">REVIEW CHECKLIST</p><h3>Before a lesson can be called reviewed</h3><ol><li>Match the topic to the correct board, course, syllabus edition and learning outcome.</li><li>Check technical accuracy, examples, accessibility and language with a qualified subject reviewer.</li><li>Record source links and item-level permission/licence for every reused asset.</li><li>Run learner-safety, privacy and answer-key checks; resolve reviewer feedback.</li><li>Publish a version date, review scope, known limits and a way to report an issue.</li></ol></div>
            <div className="review-status-panel"><p className="public-eyebrow">STATUS LABELS</p><h3>Progress is visible, not implied</h3><ul><li><b>Live map</b><span>Published syllabus outline with source links—not full teaching content.</span></li><li><b>Draft</b><span>Being prepared; not yet reviewed or approved.</span></li><li><b>Reviewed lesson</b><span>Subject review completed for the stated edition/scope and version.</span></li><li><b>Planned</b><span>Not a live learning library. No coverage should be assumed.</span></li></ul></div>
          </div>
          <aside className="review-feedback-note"><ShieldCheck size={20} /><p><b>Corrections and feedback matter.</b> Report a broken source, syllabus mismatch, accessibility issue or content concern through <a href={sitePath("/contact/")}>Feedback &amp; contact</a>. We do not display fabricated star ratings, testimonials or reviewer approvals; public review records should only be added when they are real and consented.</p></aside>
          <p className="review-photo-attribution"><b>Homepage photograph:</b> “Two children reading together in a classroom,” school projects / Pexels. <a href="https://www.pexels.com/photo/two-children-reading-in-a-classroom-18650478/" target="_blank" rel="noreferrer">Photo source</a> · <a href="https://www.pexels.com/license/" target="_blank" rel="noreferrer">Pexels license</a>.</p>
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
