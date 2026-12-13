/**
 * Hand-drawn outline illustrations for the four tracks.
 *
 * Single-weight ink line art on a pastel block, in the visual language of the
 * supplied template references. Authored as SVG so they stay sharp, themeable
 * through currentColor, and small in the bundle.
 */

type ArtProps = { className?: string; title?: string };

const wrap = (
  title: string | undefined,
  children: React.ReactNode,
  className?: string,
) => (
  <svg
    viewBox="0 0 200 200"
    role={title ? "img" : "presentation"}
    aria-label={title}
    aria-hidden={title ? undefined : true}
    className={className}
    fill="none"
    stroke="currentColor"
    strokeWidth="2.6"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {title ? <title>{title}</title> : null}
    {children}
  </svg>
);

/** Diploma: gear + ruler + wrench, workshop feel. */
export function ArtDiploma({ className, title }: ArtProps) {
  return wrap(
    title,
    <>
      <circle cx="74" cy="82" r="34" />
      <circle cx="74" cy="82" r="13" />
      <path d="M74 48v-9M74 125v-9M40 82h-9M117 82h-9M50 58l-6-6M104 112l-6-6M50 106l-6 6M104 52l-6 6" />
      <path d="M128 128l34-34a10 10 0 0 1 14 14l-11 11 6 6-9 9-6-6-11 11a10 10 0 0 1-14-14z" />
      <path d="M46 150h52M46 162h34" />
    </>,
    className,
  );
}

/** Boards: open book with a pencil and a rising step line. */
export function ArtBoards({ className, title }: ArtProps) {
  return wrap(
    title,
    <>
      <path d="M100 62c-12-8-28-11-44-9v74c16-2 32 1 44 9" />
      <path d="M100 62c12-8 28-11 44-9v74c-16-2-32 1-44 9" />
      <path d="M100 62v83" />
      <path d="M60 82h22M60 96h18M118 82h22M118 96h18" />
      <path d="M136 150l26-26 10 10-26 26-14 4z" />
    </>,
    className,
  );
}

/** JEE: atom orbit + formula sheet. */
export function ArtJee({ className, title }: ArtProps) {
  return wrap(
    title,
    <>
      <ellipse cx="100" cy="90" rx="46" ry="20" />
      <ellipse
        cx="100"
        cy="90"
        rx="46"
        ry="20"
        transform="rotate(60 100 90)"
      />
      <ellipse
        cx="100"
        cy="90"
        rx="46"
        ry="20"
        transform="rotate(-60 100 90)"
      />
      <circle cx="100" cy="90" r="6" fill="currentColor" />
      <path d="M52 146h44M52 158h32M116 150l8-8 8 8 8-14" />
    </>,
    className,
  );
}

/** NEET: leaf + microscope. */
export function ArtNeet({ className, title }: ArtProps) {
  return wrap(
    title,
    <>
      <path d="M54 66c30-10 56 4 58 34-30 8-56-6-58-34z" />
      <path d="M54 66c14 10 24 24 30 44" />
      <path d="M132 58l16 16-22 22-16-16z" />
      <path d="M110 80l-16 16" />
      <path d="M118 118c18 0 32 12 32 26H86c0-14 14-26 32-26z" />
      <path d="M92 144v12h52v-12M104 156v10M132 156v10" />
    </>,
    className,
  );
}

export const trackArt = {
  diploma: ArtDiploma,
  board: ArtBoards,
  jee: ArtJee,
  neet: ArtNeet,
} as const;

/** Decorative squiggle used under headings. */
export function Squiggle({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 12"
      className={className}
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
    >
      <path d="M2 7c8-6 16 6 24 0s16-6 24 0 16 6 24 0 16-6 24 0" />
    </svg>
  );
}
