"use client";

import { useMemo, useState } from "react";
import { BookOpen, ChevronRight, Search, ShieldCheck } from "lucide-react";
import { PublicFooter, PublicHeader } from "@/components/public-shell";
import { CourseIcon } from "@/components/course-icon";
import { courses } from "@/lib/syllabus";
import { coursePath, sitePath } from "@/lib/site-path";

export default function DiplomaMechanicalCatalogPage() {
  const [query, setQuery] = useState("");
  const [type, setType] = useState("All course types");
  const courseTypes = [
    "All course types",
    ...new Set(courses.map((course) => course.assessment)),
  ];
  const filteredCourses = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return courses.filter((course) => {
      const matchesQuery = `${course.code} ${course.title} ${course.short}`
        .toLowerCase()
        .includes(normalized);
      return (
        matchesQuery &&
        (type === "All course types" || course.assessment === type)
      );
    });
  }, [query, type]);

  return (
    <div className="public-page">
      <a className="skip-link" href="#catalog-main">
        Skip to content
      </a>
      <PublicHeader />
      <main className="public-main catalog-main" id="catalog-main">
        <nav className="public-breadcrumbs" aria-label="Breadcrumb">
          <a href={sitePath("/")}>Home</a>
          <ChevronRight size={14} aria-hidden="true" />
          <a href={`${sitePath("/")}#learning-paths`}>Learning paths</a>
          <ChevronRight size={14} aria-hidden="true" />
          <span>Diploma · Bihar SBTE</span>
        </nav>
        <section className="catalog-intro">
          <div>
            <p className="public-eyebrow">CURRENT PILOT · BIHAR SBTE</p>
            <h1>
              Mechanical <span>·</span> Semester III
            </h1>
            <p className="public-lede">
              Browse the nine course maps for the Bihar SBTE Diploma Mechanical
              Semester III pilot.
            </p>
          </div>
          <span className="public-status-pill">
            <i aria-hidden="true" /> Pilot course map
          </span>
        </section>

        <div className="catalog-layout">
          <section
            className="catalog-results"
            aria-labelledby="catalog-list-title"
          >
            <div className="catalog-toolbar">
              <h2 id="catalog-list-title">
                Course maps <span>({filteredCourses.length})</span>
              </h2>
              <label className="catalog-search">
                <Search size={17} aria-hidden="true" />
                <span className="sr-only">Search by course name or code</span>
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search course name or code"
                />
              </label>
              <label className="catalog-filter">
                <span>Course type</span>
                <select
                  value={type}
                  onChange={(event) => setType(event.target.value)}
                >
                  {courseTypes.map((courseType) => (
                    <option key={courseType}>{courseType}</option>
                  ))}
                </select>
              </label>
            </div>

            {filteredCourses.length ? (
              <div className="public-course-list">
                {filteredCourses.map((course) => (
                  <a
                    className="public-course-row"
                    href={coursePath(course)}
                    key={course.id}
                  >
                    <span
                      className={`public-course-icon tone-${course.tone}`}
                      aria-hidden="true"
                    >
                      <CourseIcon name={course.icon} size={20} />
                    </span>
                    <span className="public-course-code">{course.code}</span>
                    <span className="public-course-copy">
                      <strong>{course.title}</strong>
                      <small>
                        {course.units.length
                          ? `${course.units.length} units`
                          : "Activity-based"}{" "}
                        <i>·</i> {course.assessment}
                      </small>
                    </span>
                    <span className="public-map-status">
                      <BookOpen size={14} /> Map available
                    </span>
                    <ChevronRight
                      className="public-course-arrow"
                      size={18}
                      aria-hidden="true"
                    />
                  </a>
                ))}
              </div>
            ) : (
              <div className="catalog-empty" role="status">
                <Search size={20} />
                <strong>No course maps match this search.</strong>
                <span>Try a course title, code, or another course type.</span>
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setType("All course types");
                  }}
                >
                  Clear search and filters
                </button>
              </div>
            )}
          </section>

          <aside className="catalog-aside">
            <div className="catalog-note-card">
              <ShieldCheck size={20} />
              <p className="public-eyebrow">STATUS GUIDE</p>
              <h2>
                Map available.
                <br />
                Lessons not published.
              </h2>
              <p>
                Course names and unit outlines are shown for syllabus
                navigation. Explanations, examples, questions, and answers
                remain unavailable until human-authored material receives
                subject-expert review.
              </p>
            </div>
            <a
              className="catalog-source-link"
              href={sitePath("/about/sources-and-review/")}
            >
              View sources &amp; review notes <ChevronRight size={15} />
            </a>
          </aside>
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}
