import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  ChevronRight,
  ExternalLink,
  FileText,
  ShieldCheck,
} from "lucide-react";
import { PublicFooter, PublicHeader } from "@/components/public-shell";
import { CourseIcon } from "@/components/course-icon";
import { courses } from "@/lib/syllabus";
import { learningReferences } from "@/lib/references";
import {
  coursePath,
  courseSlug,
  pilotCatalogPath,
  sitePath,
} from "@/lib/site-path";

export const dynamicParams = false;

export function generateStaticParams() {
  return courses.map((course) => ({ courseSlug: courseSlug(course) }));
}

type CoursePageProps = { params: Promise<{ courseSlug: string }> };

async function getCourse(params: CoursePageProps["params"]) {
  const { courseSlug: slug } = await params;
  return courses.find((course) => courseSlug(course) === slug);
}

export async function generateMetadata({
  params,
}: CoursePageProps): Promise<Metadata> {
  const course = await getCourse(params);
  const pageUrl = course
    ? `https://p4rnt.github.io/3rd-sem/courses/${courseSlug(course)}/`
    : "https://p4rnt.github.io/3rd-sem/";
  const title = course
    ? `${course.code} ${course.short} · Bihar SBTE Semester III · 3rd-sem`
    : "Course map · 3rd-sem";
  const description = course
    ? `View the Bihar SBTE Diploma Mechanical Semester III map for ${course.title}: official course code, unit headings, listed course type, and source links.`
    : "Bihar SBTE Diploma Mechanical Semester III course map.";
  return {
    title,
    description,
    alternates: { canonical: pageUrl },
    openGraph: {
      title,
      description,
      url: pageUrl,
      siteName: "3rd-sem",
      type: "article",
    },
    twitter: { card: "summary", title, description },
  };
}

export default async function PublicCourseDetailPage({
  params,
}: CoursePageProps) {
  const course = await getCourse(params);
  if (!course) notFound();
  const index = courses.findIndex((item) => item.id === course.id);
  const relatedReferences = learningReferences.filter((reference) =>
    reference.courseCodes?.includes(course.code),
  );
  const previousCourse = courses[index - 1];
  const nextCourse = courses[index + 1];

  return (
    <div className="public-page">
      <a className="skip-link" href="#course-detail-main">
        Skip to content
      </a>
      <PublicHeader />
      <main className="public-main public-detail-main" id="course-detail-main">
        <nav className="public-breadcrumbs" aria-label="Breadcrumb">
          <a href={sitePath("/")}>Home</a>
          <ChevronRight size={14} aria-hidden="true" />
          <a href={pilotCatalogPath}>Diploma · Bihar SBTE</a>
          <ChevronRight size={14} aria-hidden="true" />
          <span>{course.code}</span>
        </nav>

        <section className="detail-heading">
          <span
            className={`public-course-icon detail-course-icon tone-${course.tone}`}
            aria-hidden="true"
          >
            <CourseIcon name={course.icon} size={26} />
          </span>
          <div className="detail-title-block">
            <p className="public-eyebrow">
              BIHAR SBTE · MECHANICAL · SEMESTER III
            </p>
            <h1>{course.title}</h1>
            <div className="detail-meta">
              <span>
                Course code <b>{course.code}</b>
              </span>
              <span>{course.assessment}</span>
              <span>
                {course.units.length
                  ? `${course.units.length} units`
                  : "Activity-based"}
              </span>
            </div>
          </div>
          <span className="public-status-pill">
            <i aria-hidden="true" /> Course map available
          </span>
        </section>

        <div className="detail-status-callout" role="note">
          <ShieldCheck size={19} />
          <div>
            <strong>
              Course map only · Study notes and PYQs are not available.
            </strong>
            <span>
              This page lists unit headings and references; it does not include
              lesson explanations, worked examples, or answer keys.
            </span>
          </div>
        </div>

        <div className="detail-columns">
          <section
            className="unit-outline"
            aria-labelledby="unit-outline-title"
          >
            <div className="detail-section-heading">
              <p className="public-eyebrow">SYLLABUS OUTLINE</p>
              <h2 id="unit-outline-title">Unit map</h2>
              <p>
                Open a unit to view its listed heading. No unverified lesson
                text or duration is added.
              </p>
            </div>
            {course.units.length ? (
              <div className="public-unit-list">
                {course.units.map((unit, unitIndex) => (
                  <details className="public-unit" key={unit.id}>
                    <summary>
                      <span className="public-unit-number">
                        {String(unitIndex + 1).padStart(2, "0")}
                      </span>
                      <span>
                        <small>
                          UNIT {String(unitIndex + 1).padStart(2, "0")}
                        </small>
                        <b>{unit.title}</b>
                      </span>
                      <ChevronRight size={17} aria-hidden="true" />
                    </summary>
                    <div className="public-unit-body">
                      <FileText size={15} />
                      <div>
                        <p>
                          Unit heading from the current course map. Detailed
                          topic mapping and lesson material are not published on
                          this page.
                        </p>
                        <a
                          className="unit-report-link"
                          href={`https://github.com/P4rnt/3rd-sem/issues/new?title=${encodeURIComponent(`Course map correction: ${course.code} · ${unit.title}`)}`}
                          target="_blank"
                          rel="noreferrer"
                        >
                          Kuch galat lage? Report karo
                        </a>
                      </div>
                    </div>
                  </details>
                ))}
              </div>
            ) : (
              <div className="no-unit-outline">
                <FileText size={18} />
                <p>
                  No unit headings are listed for this activity-based course in
                  the current course map.
                </p>
              </div>
            )}
          </section>

          <aside className="detail-sidebar">
            <section className="detail-aside-card">
              <p className="public-eyebrow">SOURCE NOTES</p>
              <h2>References for this map</h2>
              <p>
                Links point to the original publishers. Linking does not grant
                reuse permission.
              </p>
              <ul className="detail-reference-list">
                {relatedReferences.map((reference) => (
                  <li key={reference.url}>
                    <a href={reference.url} target="_blank" rel="noreferrer">
                      {reference.title}
                      <ExternalLink size={13} />
                    </a>
                    <small>{reference.organization}</small>
                    <span className={`reference-rights ${reference.status}`}>
                      {reference.status === "link-only"
                        ? "Link only"
                        : "Check item-level rights"}
                    </span>
                  </li>
                ))}
              </ul>
              <a
                className="detail-all-sources"
                href={sitePath("/about/sources-and-review/")}
              >
                Sources &amp; rights approach <ChevronRight size={15} />
              </a>
            </section>
            <section className="detail-aside-card detail-review-card">
              <p className="public-eyebrow">PUBLICATION STATUS</p>
              <h2>Outline only</h2>
              <p>
                Lessons, questions, answers, and media stay unpublished until
                human authorship, source rights, and subject-expert review are
                confirmed.
              </p>
            </section>
          </aside>
        </div>

        <nav className="course-sequence" aria-label="Course navigation">
          {previousCourse ? (
            <a href={coursePath(previousCourse)}>
              <span>Previous course</span>
              <b>
                {previousCourse.code} · {previousCourse.short}
              </b>
            </a>
          ) : (
            <span />
          )}
          {nextCourse ? (
            <a className="course-sequence-next" href={coursePath(nextCourse)}>
              <span>Next course</span>
              <b>
                {nextCourse.code} · {nextCourse.short}
              </b>
            </a>
          ) : (
            <span />
          )}
        </nav>
      </main>
      <PublicFooter />
    </div>
  );
}
