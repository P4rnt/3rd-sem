import { PublicFooter, PublicHeader } from "@/components/public-shell";
import { publicPageMetadata } from "@/lib/seo";
import { sitePath } from "@/lib/site-path";

export const metadata = publicPageMetadata(
  "FAQ",
  "Frequently asked questions about the 3rd-sem course-map pilot, fees, language, offline access, and browser data.",
  "/faq/",
);

const answers = [
  {
    q: "Is 3rd-sem free?",
    a: "The current public course maps can be browsed without a fee or sign-up.",
  },
  {
    q: "Are full notes, lessons, or PYQs available?",
    a: "Not yet. The public pilot currently contains nine course maps and unit headings for Bihar SBTE Diploma Mechanical Semester III. No lesson notes or question bank are published.",
  },
  {
    q: "Is this an official SBTE Bihar site?",
    a: "No. 3rd-sem is an independent project. Check current syllabus and exam notices with the official board or institution.",
  },
  {
    q: "Where does my data go?",
    a: "The current workspace saves preferences and syllabus-space metadata in browser storage on your device. PDF parsing runs in your browser; file bytes and extracted body text are not sent to a 3rd-sem application server. See the privacy policy for details.",
  },
  {
    q: "Does everything work offline?",
    a: "The PWA can cache parts of the app after a visit. External source links and every public course page are not guaranteed to work offline or remain current in a cached copy.",
  },
  {
    q: "Is the syllabus available in Hindi?",
    a: "Some workspace controls have Hindi/Hinglish labels, but the current course names and unit maps are in English. Hindi course content is not published yet.",
  },
  {
    q: "Can I download the official syllabus here?",
    a: "3rd-sem links to the official source directory but does not republish the syllabus PDF. Open the original publisher’s site and follow its current access and use terms.",
  },
];

export default function FAQPage() {
  return (
    <div className="public-page">
      <a className="skip-link" href="#faq-main">
        Skip to content
      </a>
      <PublicHeader />
      <main className="public-main info-page" id="faq-main">
        <p className="public-eyebrow">QUICK ANSWERS</p>
        <h1>FAQ</h1>
        <p className="public-lede">
          Straight answers about the pilot, what’s live, and how the prototype
          handles your data.
        </p>
        <div className="faq-list">
          {answers.map(({ q, a }) => (
            <details className="public-unit faq-item" key={q}>
              <summary>
                <span>
                  <b>{q}</b>
                </span>
                <span className="faq-plus" aria-hidden="true">
                  +
                </span>
              </summary>
              <div className="public-unit-body">
                <p>{a}</p>
              </div>
            </details>
          ))}
        </div>
        <a className="info-action" href={sitePath("/contact/")}>
          Send feedback
        </a>
      </main>
      <PublicFooter />
    </div>
  );
}
