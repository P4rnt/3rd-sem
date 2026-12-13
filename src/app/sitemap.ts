import type { MetadataRoute } from "next";
import { courses } from "@/lib/syllabus";
import { courseSlug } from "@/lib/site-path";

export const dynamic = "force-static";

const site = "https://p4rnt.github.io/3rd-sem";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "",
    "/paths/diploma/",
    "/paths/diploma/bihar-sbte/mechanical/semester-iii/",
    "/about/",
    "/about/sources-and-review/",
    "/privacy/",
    "/terms/",
    "/faq/",
    "/contact/",
    "/whats-new/",
    "/learn/",
    "/learn/diploma/",
    "/learn/diploma/bihar/sbte/mechanical/semester-3/",
  ];
  return [
    ...pages.map((path, index) => ({
      url: `${site}${path || "/"}`,
      changeFrequency: index === 0 ? ("weekly" as const) : ("monthly" as const),
      priority: index === 0 ? 1 : 0.7,
    })),
    ...courses.map((course) => ({
      url: `${site}/courses/${courseSlug(course)}/`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
