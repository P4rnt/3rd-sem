import { ChevronRight } from "lucide-react";
import { PublicFooter, PublicHeader } from "@/components/public-shell";
import { publicPageMetadata } from "@/lib/seo";
import { pilotCatalogPath, sitePath } from "@/lib/site-path";

export const metadata = publicPageMetadata(
  "What’s new",
  "Recent public updates to the 3rd-sem course-map pilot.",
  "/whats-new/",
);

export default function WhatsNewPage() {
  return (
    <div className="public-page">
      <a className="skip-link" href="#whats-new-main">
        Skip to content
      </a>
      <PublicHeader />
      <main className="public-main info-page" id="whats-new-main">
        <p className="public-eyebrow">PRODUCT UPDATES</p>
        <h1>What’s new</h1>
        <p className="public-lede">
          A short record of features that are available on the public site—no
          unreleased roadmap items listed as live.
        </p>
        <article className="release-card">
          <p className="public-eyebrow">CURRENT PUBLIC RELEASE</p>
          <h2>Course maps are easier to find and follow</h2>
          <ul>
            <li>
              Browse all nine Bihar SBTE Mechanical Semester III course maps.
            </li>
            <li>
              Search by course name or code and filter by the listed course
              type.
            </li>
            <li>
              Open a course page for its unit outline, source links, and
              navigation to adjacent courses.
            </li>
            <li>
              Read the project’s privacy, terms, source-rights, and feedback
              information.
            </li>
          </ul>
          <a className="info-action" href={pilotCatalogPath}>
            Browse the pilot catalog <ChevronRight size={15} />
          </a>
        </article>
        <a className="info-secondary-link" href={sitePath("/contact/")}>
          Report an issue or suggest an improvement
        </a>
      </main>
      <PublicFooter />
    </div>
  );
}
