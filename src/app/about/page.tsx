import { PublicFooter, PublicHeader } from "@/components/public-shell";
import { publicPageMetadata } from "@/lib/seo";
import { sitePath } from "@/lib/site-path";

export const metadata = publicPageMetadata(
  "About 3rd-sem",
  "About the 3rd-sem learning project and its current Bihar SBTE Diploma Mechanical Semester III pilot.",
  "/about/",
);

export default function AboutPage() {
  return (
    <div className="public-page">
      <a className="skip-link" href="#about-main">
        Skip to content
      </a>
      <PublicHeader />
      <main className="public-main info-page" id="about-main">
        <p className="public-eyebrow">ABOUT THE PROJECT</p>
        <h1>One semester map, made easier to navigate.</h1>
        <p className="public-lede">
          3rd-sem is an independent learning project. The current public pilot
          brings together the nine Bihar SBTE Diploma Mechanical Semester III
          course maps, unit headings, and links to source references.
        </p>
        <section className="info-panel">
          <h2>What’s available now</h2>
          <p>
            Students can search the pilot catalog by course name or code, open a
            course map, and follow its source links. This site currently
            provides syllabus maps—not complete lessons, practice questions, or
            previous-year question papers.
          </p>
          <a
            className="info-action"
            href={sitePath(
              "/paths/diploma/bihar-sbte/mechanical/semester-iii/",
            )}
          >
            Browse the 9 course maps
          </a>
        </section>
        <section className="info-panel">
          <h2>What 3rd-sem is—and isn’t</h2>
          <p>
            The project is not affiliated with Bihar SBTE, a school board,
            university, or examination body. Official names and syllabus
            references identify the curriculum being mapped; they do not imply
            endorsement.
          </p>
          <p>
            The repository’s MIT software licence names Prashant Kumar. That
            licence covers the software only, not third-party syllabus or
            learning material.
          </p>
        </section>
        <section className="info-panel">
          <h2>How the project grows</h2>
          <p>
            New branches, semesters, and learning paths should be added when
            their syllabus maps and references are ready. Public source links
            are not treated as permission to reproduce the linked material.
          </p>
          <a
            className="info-action"
            href={sitePath("/about/sources-and-review/")}
          >
            Read the sources and review approach
          </a>
        </section>
      </main>
      <PublicFooter />
    </div>
  );
}
