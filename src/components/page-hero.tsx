import { Squiggle } from "@/components/track-art";

/**
 * Editorial page header with a hand-drawn character scene.
 *
 * Every app page gets a figure so the screen reads like a page from the
 * template rather than a text-only admin panel. The art is decorative; the
 * heading and kicker carry the meaning for screen readers.
 */
export function PageHero({
  kicker,
  title,
  highlight,
  lede,
  art,
  meta,
  action,
  tint = "butter",
}: {
  kicker: React.ReactNode;
  title: string;
  highlight?: string;
  lede?: string;
  art: React.ReactNode;
  meta?: React.ReactNode;
  action?: React.ReactNode;
  tint?: "butter" | "lilac" | "sage" | "sky" | "blush";
}) {
  return (
    <section className="sx-pagehero" aria-labelledby="pagehero-title">
      <div className="sx-pagehero-copy">
        <p className="sx-kicker">{kicker}</p>
        <h1 id="pagehero-title" className="sx-display">
          {title}
          {highlight ? (
            <>
              {" "}
              <span className="sx-hl">{highlight}</span>
            </>
          ) : null}
        </h1>
        {lede ? <p className="sx-lede">{lede}</p> : null}
        {meta ? <div className="sx-pagehero-meta">{meta}</div> : null}
        <Squiggle className="sx-squiggle" />
        {action ? <div className="sx-pagehero-action">{action}</div> : null}
      </div>
      <div className={`sx-pagehero-art sx-pagehero-art--${tint}`} aria-hidden="true">
        {art}
      </div>
    </section>
  );
}
