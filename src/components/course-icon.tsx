import type { CourseIconName } from "@/lib/syllabus";

type Props = { name: CourseIconName; size?: number };

/** One consistent, decorative outline icon per official course-map category. */
export function CourseIcon({ name, size = 22 }: Props) {
  const shared = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
    focusable: false as const,
  };

  switch (name) {
    case "manufacturing":
      return (
        <svg {...shared}>
          <path d="M3 21V11l6 3.5V11l6 3.5V6h6v15z" />
          <path d="M6 17h1m4 0h1m4-7h1m0 4h1m0 4h1M17 3v3" />
        </svg>
      );
    case "materials":
      return (
        <svg {...shared}>
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.8"
            transform="rotate(30 12 12)"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.8"
            transform="rotate(-30 12 12)"
          />
          <circle cx="12" cy="12" r="1.5" />
        </svg>
      );
    case "strength":
      return (
        <svg {...shared}>
          <path d="M4 9v6m3-9v12m10-12v12m3-9v6M7 12h10" />
          <path d="M3 9h2m-2 6h2m14-6h2m-2 6h2" />
        </svg>
      );
    case "thermodynamics":
      return (
        <svg {...shared}>
          <path d="M10 14.8V5a2 2 0 0 1 4 0v9.8a4.5 4.5 0 1 1-4 0Z" />
          <path d="M12 11v7m4-13h3m-3 4h2" />
          <circle cx="12" cy="18" r="1.5" />
        </svg>
      );
    case "cad":
      return (
        <svg {...shared}>
          <path d="M4 20 15.5 8.5m0 0 2-5 3 3-5 2m0 0 5.5 5.5M4 20l5.5-1.5" />
          <path d="m6 17 1 1m2-3 1 1m2-3 1 1" />
        </svg>
      );
    case "internship":
      return (
        <svg {...shared}>
          <rect x="3" y="7" width="18" height="13" rx="2" />
          <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18m-11 0v2h4v-2" />
        </svg>
      );
    case "constitution":
      return (
        <svg {...shared}>
          <path d="M3 8h18L12 3 3 8Zm2 2v8m4-8v8m6-8v8m4-8v8M3 20h18" />
        </svg>
      );
    case "knowledge":
      return (
        <svg {...shared}>
          <path d="M3 5.5c3.2-1.2 6.2-.7 9 1.2v13c-2.8-1.9-5.8-2.4-9-1.2zm18 0c-3.2-1.2-6.2-.7-9 1.2v13c2.8-1.9 5.8-2.4 9-1.2z" />
          <path d="M7 9h2m-2 3h2m6-3h2m-2 3h2" />
        </svg>
      );
    case "community":
      return (
        <svg {...shared}>
          <circle cx="9" cy="8" r="3" />
          <path d="M3 20v-2a6 6 0 0 1 12 0v2zm13-9a3 3 0 1 0-1-5.8m2 8a5 5 0 0 1 4 5v1h-3" />
        </svg>
      );
  }
}
