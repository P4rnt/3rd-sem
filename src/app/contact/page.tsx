import { ExternalLink, MessageSquareWarning } from "lucide-react";
import { PublicFooter, PublicHeader } from "@/components/public-shell";
import { publicPageMetadata } from "@/lib/seo";

export const metadata = publicPageMetadata(
  "Feedback & contact",
  "Report a course-map error or send feedback about 3rd-sem through the project issue tracker.",
  "/contact/",
);

export default function ContactPage() {
  return (
    <div className="public-page">
      <a className="skip-link" href="#contact-main">
        Skip to content
      </a>
      <PublicHeader />
      <main className="public-main info-page" id="contact-main">
        <p className="public-eyebrow">FEEDBACK &amp; SUPPORT</p>
        <h1>Found something to fix?</h1>
        <p className="public-lede">
          Report a broken link, a course-map mismatch, or an accessibility issue
          through the project’s public issue tracker.
        </p>
        <section className="info-panel contact-panel">
          <MessageSquareWarning size={26} aria-hidden="true" />
          <h2>Report a problem</h2>
          <p>
            GitHub issues are public. Please don’t include your phone number,
            private documents, student records, or other personal information in
            a report.
          </p>
          <a
            className="info-action"
            href="https://github.com/P4rnt/3rd-sem/issues/new"
            target="_blank"
            rel="noreferrer"
          >
            Open feedback form <ExternalLink size={15} />
          </a>
        </section>
        <p className="info-muted">
          No response-time promise or WhatsApp community is published yet; those
          channels will be added only when a maintained contact route is
          available.
        </p>
      </main>
      <PublicFooter />
    </div>
  );
}
