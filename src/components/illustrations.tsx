/**
 * Hand-drawn character library.
 *
 * Style rules (matching the supplied template):
 *  - one ink weight, no fills, rounded caps, transparent background
 *  - oversized round head, hair drawn as a separate shape that hugs the skull
 *  - narrow torso whose shoulders sit under the chin, arms clearly outside the
 *    silhouette, two long legs, blocky shoes
 *  - props (book, laptop, board, bag, phone) drawn as simple geometric objects
 *
 * Shared basis: viewBox 0 0 200 260.
 *   head circle  cx 100 cy 64 r 29   (top 35, chin 93)
 *   neck         93 → 104
 *   shoulders    y 106, x 78 / 122
 *   hips         y 180
 *   shoes        y 226 → 242
 */

type FigureProps = { className?: string; title?: string };

function Frame({
  title,
  className,
  viewBox = "0 0 200 260",
  width = "2.8",
  children,
}: {
  title?: string;
  className?: string;
  viewBox?: string;
  width?: string;
  children: React.ReactNode;
}) {
  return (
    <svg
      viewBox={viewBox}
      className={className}
      role={title ? "img" : "presentation"}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      fill="none"
      stroke="currentColor"
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {title ? <title>{title}</title> : null}
      {children}
    </svg>
  );
}

/* ------------------------------------------------------------- building --- */

type Hair = "short" | "bob" | "bun" | "hijab" | "curly";
type Face = "happy" | "open" | "calm";

function Head({
  hair = "short",
  face = "happy",
  glasses = false,
}: {
  hair?: Hair;
  face?: Face;
  glasses?: boolean;
}) {
  return (
    <>
      {hair === "hijab" ? (
        // outer drape hugging the skull and falling to the shoulders
        <path d="M70 116c-9-40 5-64 30-64s39 24 30 64" />
      ) : null}
      <circle cx="100" cy="64" r="29" />
      {/* neck */}
      <path d="M94 91v12M106 91v12" />

      {hair === "short" ? (
        <>
          <path d="M68 62c0-22 14-34 32-34s32 12 32 34" />
          <path d="M68 62c7-3 11-8 13-15 3 7 8 11 14 11 5 0 9-4 11-9 3 6 7 9 13 9" />
          <path d="M68 62v7M132 62v7" />
        </>
      ) : null}
      {hair === "curly" ? (
        <>
          <path d="M67 64a9 9 0 0 1 5-15 10 10 0 0 1 16-8 10 10 0 0 1 19 0 10 10 0 0 1 16 8 9 9 0 0 1 5 15" />
          <path d="M67 64v6M133 64v6" />
        </>
      ) : null}
      {hair === "bob" || hair === "bun" ? (
        <>
          <path d="M67 88c-6-36 9-60 33-60s39 24 33 60" />
          <path d="M67 64c8-3 12-9 14-17 3 8 9 12 19 12s16-4 19-12c2 8 6 14 14 17" />
        </>
      ) : null}
      {hair === "bun" ? <circle cx="100" cy="24" r="9" /> : null}

      {face === "happy" ? (
        <>
          <path d="M84 60c2.5-3.5 7-3.5 9.5 0" />
          <path d="M107 60c2.5-3.5 7-3.5 9.5 0" />
          <path d="M92 74c4 6 12 6 16 0" />
        </>
      ) : null}
      {face === "open" ? (
        <>
          <circle cx="89" cy="61" r="2.7" fill="currentColor" stroke="none" />
          <circle cx="111" cy="61" r="2.7" fill="currentColor" stroke="none" />
          <path d="M92 74c4 6 12 6 16 0" />
        </>
      ) : null}
      {face === "calm" ? (
        <>
          <path d="M85 61c2.5-3 6.5-3 9 0" />
          <path d="M106 61c2.5-3 6.5-3 9 0" />
          <path d="M94 76c3 3 9 3 12 0" />
        </>
      ) : null}

      {glasses ? (
        <>
          <circle cx="89" cy="61" r="9" />
          <circle cx="111" cy="61" r="9" />
          <path d="M98 61h4" />
        </>
      ) : null}
    </>
  );
}

/** Narrow tunic: shoulder curve, straight sides, hem. */
function Torso({ hem = 180, collar = true }: { hem?: number; collar?: boolean }) {
  return (
    <>
      <path
        d={`M82 118c0-8 8-12 18-12s18 4 18 12v${hem - 118}c0 5-8 8-18 8s-18-3-18-8z`}
      />
      {collar ? <path d="M94 106l6 8 6-8" /> : null}
    </>
  );
}

function Legs({ hem = 180, shoes = true }: { hem?: number; shoes?: boolean }) {
  return (
    <>
      <path d={`M92 ${hem - 4}v${222 - hem}`} />
      <path d={`M108 ${hem - 4}v${222 - hem}`} />
      {shoes ? (
        <>
          <rect x="74" y="222" width="24" height="16" rx="7" />
          <rect x="102" y="222" width="24" height="16" rx="7" />
        </>
      ) : null}
    </>
  );
}

/** Arm as a quadratic curve from the shoulder to a mitten hand. */
function Arm({
  x1,
  y1,
  cx,
  cy,
  x2,
  y2,
  hand = true,
  r = 6,
}: {
  x1: number;
  y1: number;
  cx: number;
  cy: number;
  x2: number;
  y2: number;
  hand?: boolean;
  r?: number;
}) {
  return (
    <>
      <path d={`M${x1} ${y1}Q${cx} ${cy} ${x2} ${y2}`} />
      {hand ? <circle cx={x2} cy={y2} r={r} /> : null}
    </>
  );
}

const spark = (x: number, y: number, s = 7) => (
  <g key={`s${x}-${y}`}>
    <path d={`M${x} ${y - s}v${s * 2}`} />
    <path d={`M${x - s} ${y}h${s * 2}`} />
  </g>
);

/* ------------------------------------------------------------ characters --- */

/** Open book held in both hands at chest height. */
function OpenBook({ y = 152, scale = 1 }: { y?: number; scale?: number }) {
  const w = 27 * scale;
  return (
    <g>
      <path
        d={`M${100 - w} ${y + 6}c${w * 0.45} -5 ${w * 0.75} -5 ${w} -1c${w * 0.25} -4 ${w * 0.55} -4 ${w} 1v${20 * scale}c-${w * 0.45} -5 -${w * 0.75} -5 -${w} -1c-${w * 0.25} -4 -${w * 0.55} -4 -${w} 1z`}
      />
      <path d={`M100 ${y + 5}v${20 * scale}`} />
    </g>
  );
}

/** Standing student reading. Library + dashboard empty state. */
export function StudentReading({ className, title }: FigureProps) {
  return (
    <Frame className={className} title={title}>
      <Head hair="short" face="happy" />
      <Torso />
      <Legs />
      <OpenBook y={142} scale={1.15} />
      <Arm x1={80} y1={118} cx={68} cy={142} x2={82} y2={158} hand={false} />
      <Arm x1={120} y1={118} cx={132} cy={142} x2={118} y2={158} hand={false} />
      <circle cx="80" cy="160" r="6" />
      <circle cx="120" cy="160" r="6" />
    </Frame>
  );
}

/** Student in hijab with a shoulder bag. Profile + onboarding. */
export function StudentHijab({ className, title }: FigureProps) {
  return (
    <Frame className={className} title={title}>
      <Head hair="hijab" face="happy" />
      <Torso hem={176} />
      {/* drape over the shoulders */}
      <path d="M74 118c2 14 0 26-2 34M126 118c-2 14 0 26 2 34" />
      <Legs hem={176} />
      {/* bag strap + bag */}
      <path d="M82 112l38 56" />
      <rect x="120" y="166" width="30" height="26" rx="4" />
      <path d="M128 176h14" />
      <Arm x1={79} y1={116} cx={66} cy={140} x2={74} y2={150} hand={false} />
      <Arm x1={121} y1={114} cx={134} cy={92} x2={126} y2={84} />
    </Frame>
  );
}

/** Laptop held against the hip. Practice. */
export function StudentLaptop({ className, title }: FigureProps) {
  return (
    <Frame className={className} title={title}>
      <Head hair="bun" face="open" />
      <Torso />
      <Legs />
      {/* laptop screen on the desk */}
      <rect x="79" y="118" width="46" height="34" rx="3" />
      <path d="M86 128h18M86 136h28M86 144h14" />
      {/* desk */}
      <path d="M50 156h30M124 156h30" />
      <path d="M52 158h98l-4 8H56z" />
      <path d="M60 166v58M140 166v58" />
      <path d="M64 178h16M124 178h16" />
      <Arm x1={80} y1={120} cx={70} cy={140} x2={78} y2={152} hand={false} />
      <Arm x1={120} y1={120} cx={132} cy={140} x2={124} y2={152} hand={false} />
      <circle cx="76" cy="154" r="5.5" />
      <circle cx="126" cy="154" r="5.5" />
    </Frame>
  );
}

/** Both arms up, celebrating. Leaderboard. */
export function StudentCelebrate({ className, title }: FigureProps) {
  return (
    <Frame className={className} title={title}>
      {spark(38, 62, 6)}
      {spark(162, 58, 6)}
      {spark(52, 30, 4)}
      {spark(150, 26, 4)}
      <Head hair="curly" face="happy" />
      <Torso hem={176} />
      <Legs hem={176} />
      <Arm x1={79} y1={114} cx={56} cy={100} x2={44} y2={78} />
      <Arm x1={121} y1={114} cx={144} cy={100} x2={156} y2={78} />
    </Frame>
  );
}

/** Hand on chin, thought bubble. Progress. */
export function StudentThinking({ className, title }: FigureProps) {
  return (
    <Frame className={className} title={title}>
      <Head hair="bob" face="open" />
      <Torso />
      <Legs />
      <Arm x1={120} y1={116} cx={136} cy={112} x2={118} y2={92} hand={false} />
      <circle cx="116" cy="90" r="6.5" />
      <Arm x1={79} y1={118} cx={70} cy={150} x2={76} y2={172} />
      {/* thought bubble */}
      <circle cx="142" cy="74" r="3" />
      <circle cx="152" cy="60" r="4.5" />
      <path d="M160 22h26a10 10 0 0 1 10 10v8a10 10 0 0 1-10 10h-6l-9 9v-9h-11a10 10 0 0 1-10-10v-8a10 10 0 0 1 10-10z" />
      <circle cx="166" cy="36" r="1.8" fill="currentColor" stroke="none" />
      <circle cx="173" cy="36" r="1.8" fill="currentColor" stroke="none" />
      <circle cx="180" cy="36" r="1.8" fill="currentColor" stroke="none" />
    </Frame>
  );
}

/** Thumbs up. Dashboard hero. */
export function StudentThumbsUp({ className, title }: FigureProps) {
  return (
    <Frame className={className} title={title}>
      <Head hair="short" face="happy" />
      <Torso />
      <Legs />
      <Arm x1={79} y1={118} cx={68} cy={150} x2={74} y2={172} />
      <Arm x1={119} y1={120} cx={146} cy={136} x2={146} y2={126} hand={false} />
      {/* fist */}
      <rect x="136" y="122" width="21" height="20" rx="7" />
      <path d="M141 132h11" />
      {/* thumb */}
      <path d="M143 122v-9a4.5 4.5 0 0 1 9 0v9" />
    </Frame>
  );
}

/** Cross-legged, hands on knees. Login. */
export function StudentMeditate({ className, title }: FigureProps) {
  return (
    <Frame className={className} title={title}>
      <Head hair="bob" face="calm" />
      <path d="M83 113c0-7 8-11 17-11s17 4 17 11l5 42c1 7-10 12-22 12s-23-5-22-12z" />
      {/* crossed legs */}
      <path d="M60 170c-8 6-8 16 4 18h72c12-2 12-12 4-18" />
      <path d="M76 188c8-6 16-8 24-8s16 2 24 8" />
      {/* hands on knees */}
      <path d="M74 118c-10 14-14 30-12 46" />
      <path d="M126 118c10 14 14 30 12 46" />
      <circle cx="62" cy="166" r="6" />
      <circle cx="138" cy="166" r="6" />
      {spark(34, 70, 5)}
      {spark(168, 74, 5)}
    </Frame>
  );
}

/** Pointing at a board. Planner. */
export function StudentBoard({ className, title }: FigureProps) {
  return (
    <Frame className={className} title={title}>
      <g transform="translate(-30 10)">
        <Head hair="bun" face="open" />
        <Torso hem={176} />
        <Legs hem={176} />
        <Arm x1={120} y1={116} cx={140} cy={104} x2={150} y2={94} hand={false} />
        <circle cx="152" cy="92" r="6" />
        <Arm x1={80} y1={118} cx={66} cy={150} x2={74} y2={174} />
      </g>
      {/* board */}
      <rect x="120" y="40" width="74" height="62" rx="4" />
      <path d="M128 56h34M128 66h44M128 76h24" />
      <circle cx="178" cy="90" r="6" />
      <path d="M130 102l-22 26" strokeDasharray="1 0" />
      <path d="M146 40v-8M170 40v-8" />
    </Frame>
  );
}

/** Glasses, lanyard, clipboard. Admin. */
export function TeacherAdmin({ className, title }: FigureProps) {
  return (
    <Frame className={className} title={title}>
      <Head hair="bob" face="open" glasses />
      <Torso hem={178} />
      <Legs hem={178} />
      {/* lanyard */}
      <path d="M88 108l12 22 12-22" />
      <rect x="112" y="130" width="26" height="34" rx="3" />
      <path d="M118 144h14M118 152h9" />
      <Arm x1={79} y1={118} cx={68} cy={148} x2={76} y2={174} />
      <Arm x1={121} y1={118} cx={134} cy={150} x2={126} y2={166} hand={false} />
      <circle cx="126" cy="168" r="6" />
    </Frame>
  );
}

/** Two students chatting. Community. */
export function StudentsTalking({ className, title }: FigureProps) {
  return (
    <Frame className={className} title={title} viewBox="0 0 280 260">
      <g transform="translate(-4 6) scale(0.92)">
        <Head hair="short" face="happy" />
        <Torso hem={176} />
        <Legs hem={176} />
        <Arm x1={121} y1={118} cx={132} cy={140} x2={124} y2={156} />
        <Arm x1={79} y1={118} cx={70} cy={150} x2={76} y2={172} />
      </g>
      <g transform="translate(96 6) scale(0.92)">
        <Head hair="bob" face="happy" />
        <Torso hem={176} />
        <Legs hem={176} />
        <Arm x1={79} y1={118} cx={68} cy={140} x2={76} y2={156} />
        <Arm x1={121} y1={118} cx={130} cy={150} x2={124} y2={172} />
      </g>
      {/* speech bubbles */}
      <path d="M18 2h56a9 9 0 0 1 9 9v12a9 9 0 0 1-9 9H52l-11 9v-9H18a9 9 0 0 1-9-9V11a9 9 0 0 1 9-9z" />
      <path d="M26 14h38M26 22h24" />
      <path d="M190 2h56a9 9 0 0 1 9 9v12a9 9 0 0 1-9 9h-26l-11 9v-9h-19a9 9 0 0 1-9-9V11a9 9 0 0 1 9-9z" />
      <path d="M198 14h38M198 22h24" />
    </Frame>
  );
}

/** Five students of different heights. Landing + Learn. */
export function StudentsGroup({ className, title }: FigureProps) {
  const people = [
    { x: 6, y: 74, s: 0.62, hair: "short" as Hair },
    { x: 78, y: 40, s: 0.74, hair: "bob" as Hair },
    { x: 160, y: 78, s: 0.60, hair: "hijab" as Hair },
    { x: 228, y: 46, s: 0.72, hair: "bun" as Hair },
    { x: 306, y: 66, s: 0.66, hair: "curly" as Hair },
  ];
  return (
    <Frame className={className} title={title} viewBox="0 0 420 280" width="2.5">
      {people.map((p) => (
        <g key={p.x} transform={`translate(${p.x} ${p.y}) scale(${p.s})`}>
          <Head hair={p.hair} face="happy" />
          <Torso hem={178} />
          <Legs hem={178} shoes={false} />
          <Arm x1={79} y1={118} cx={70} cy={150} x2={76} y2={172} />
          <Arm x1={121} y1={118} cx={130} cy={150} x2={124} y2={172} />
        </g>
      ))}
      <path d="M0 264h420" strokeDasharray="4 10" />
    </Frame>
  );
}

/* -------------------------------------------------------------- doodles --- */

/** Loose notes. */
export function DoodleNotes({ className, title }: FigureProps) {
  return (
    <Frame className={className} title={title} viewBox="0 0 120 120" width="2.4">
      <path d="M22 26h54l20 18v52H22z" />
      <path d="M76 26v18h20" />
      <path d="M34 58h44M34 70h36M34 82h22" />
      <path d="M96 14v12M90 20h12" />
    </Frame>
  );
}

/** Conical flask. */
export function DoodleFlask({ className, title }: FigureProps) {
  return (
    <Frame className={className} title={title} viewBox="0 0 120 120" width="2.4">
      <path d="M46 18h28v10l-4 6v18l18 44a8 8 0 0 1-7 12H39a8 8 0 0 1-7-12l18-44V34l-4-6z" />
      <path d="M34 78h52" />
      <circle cx="48" cy="92" r="4" />
      <circle cx="66" cy="100" r="3" />
      <path d="M60 8v6M52 12h16" />
    </Frame>
  );
}

/** Pencil. */
export function DoodlePencil({ className, title }: FigureProps) {
  return (
    <Frame className={className} title={title} viewBox="0 0 120 120" width="2.4">
      <path d="M22 92l10-26 44-44a12 12 0 0 1 17 17l-44 44z" />
      <path d="M76 22l17 17" />
      <path d="M32 66l17 17" />
      <path d="M22 92l14-5-3 14z" />
      <path d="M14 106h30" />
    </Frame>
  );
}
