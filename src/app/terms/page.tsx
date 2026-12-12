import { PublicFooter, PublicHeader } from "@/components/public-shell";
import { publicPageMetadata } from "@/lib/seo";

export const metadata = publicPageMetadata(
  "Terms of use",
  "Terms and syllabus-use disclaimer for the independent 3rd-sem learning project.",
  "/terms/",
);

export default function TermsPage() {
  return (
    <div className="public-page">
      <a className="skip-link" href="#terms-main">
        Skip to content
      </a>
      <PublicHeader />
      <main className="public-main info-page" id="terms-main">
        <p className="public-eyebrow">TERMS OF USE</p>
        <h1>Use the map as a guide—not as an official notice.</h1>
        <p className="public-lede">
          By using 3rd-sem, you agree to use the site lawfully and to check
          important syllabus or examination information against the relevant
          official source.
        </p>
        <section className="info-panel">
          <h2>Independent project and syllabus disclaimer</h2>
          <p>
            3rd-sem is an independent learning project, not an official SBTE
            Bihar or examination-body website. Course maps are provided for
            navigation and study planning. Syllabi, examination dates, rules,
            and course structures can change; confirm current details with the
            relevant institution.
          </p>
          <p>
            The public pilot currently contains course maps and unit headings.
            It does not promise complete lessons, exam advice, question banks,
            or specific learning outcomes.
          </p>
        </section>
        <section className="info-panel">
          <h2>Sources and third-party material</h2>
          <p>
            Links lead to their original publishers. A public link, free
            viewing, or attribution does not itself grant permission to copy,
            adapt, translate, or redistribute material. Each third-party item
            remains subject to its own rights and terms.
          </p>
        </section>
        <section className="info-panel">
          <h2>Software and availability</h2>
          <p>
            The repository’s MIT licence applies to the software as described in
            the licence file. It does not grant rights in third-party
            educational materials. The site is provided as-is; routes and
            features may change as the pilot develops.
          </p>
          <p>
            These terms are a plain-language product notice, not legal advice.
            Applicable law may provide rights that cannot be limited by this
            notice.
          </p>
        </section>
      </main>
      <PublicFooter />
    </div>
  );
}
