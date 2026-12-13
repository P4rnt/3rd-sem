/**
 * Decorative hand-drawn doodle set used outside the four track cards:
 * a student at a desk with books, a bulb and floating notes.
 */
export function TrackDoodle({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 320 260"
      className={className}
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* desk */}
      <path d="M28 214h264M52 214v26M268 214v26" />
      {/* student */}
      <circle cx="128" cy="96" r="30" />
      <path d="M104 78c6-14 20-20 32-16 12 4 18 14 18 24" />
      <path d="M112 96h2M140 96h2" />
      <path d="M120 110c6 6 14 6 20 0" />
      <path d="M104 150c0-18 12-30 26-30s26 12 26 30v64h-52z" />
      {/* open book on desk */}
      <path d="M156 188c-10-6-22-8-34-7v26c12-1 24 1 34 7" />
      <path d="M156 188c10-6 22-8 34-7v26c-12-1-24 1-34 7z" />
      {/* floating bulb */}
      <path d="M244 62a24 24 0 1 1 34 22v14h-26V84a24 24 0 0 1-8-22z" />
      <path d="M248 108h22M250 118h18" />
      {/* sparks */}
      <path d="M212 42l-8-8M282 34l8-8M296 74h10M196 74h-10M240 26V16" />
      {/* question mark */}
      <path d="M62 70c0-12 18-14 18 0 0 8-9 8-9 16" />
      <circle cx="71" cy="98" r="1.6" fill="currentColor" />
    </svg>
  );
}
