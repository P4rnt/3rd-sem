import type { Course } from "@/lib/syllabus";

export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function sitePath(path: string) {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${basePath}${normalized}`;
}

export const pilotCatalogPath = sitePath(
  "/paths/diploma/bihar-sbte/mechanical/semester-iii/",
);

export function courseSlug(course: Course) {
  return `${course.code}-${course.id}`;
}

export function coursePath(course: Course) {
  return sitePath(`/courses/${courseSlug(course)}/`);
}
