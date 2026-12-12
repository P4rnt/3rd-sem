import { PublicFooter, PublicHeader } from "@/components/public-shell";
import { publicPageMetadata } from "@/lib/seo";

export const metadata = publicPageMetadata(
  "Privacy policy",
  "What 3rd-sem stores in your browser, how syllabus PDFs are processed, and what is not collected by the app.",
  "/privacy/",
);

export default function PrivacyPage() {
  return (
    <div className="public-page">
      <a className="skip-link" href="#privacy-main">
        Skip to content
      </a>
      <PublicHeader />
      <main className="public-main info-page" id="privacy-main">
        <p className="public-eyebrow">PRIVACY</p>
        <h1>Your workspace data stays in your browser.</h1>
        <p className="public-lede">
          This policy describes the current 3rd-sem website and prototype. It
          does not cover third-party sites you open from source links.
        </p>
        <section className="info-panel">
          <h2>What the app saves locally</h2>
          <p>
            The learning workspace stores your display name, language
            preference, and syllabus-space metadata in your browser’s local
            storage. This can include filenames, document roles, page/word
            counts, extracted course codes, and unit-heading edits.
          </p>
          <p>
            The app’s PDF parser runs in your browser. The PDF file bytes and
            extracted body text are not sent to a 3rd-sem application server.
            The current public site has no account sign-in or cloud-sync
            service.
          </p>
          <p>
            To remove this local information, clear this site’s storage in your
            browser settings. Doing so also removes locally saved workspace
            preferences.
          </p>
        </section>
        <section className="info-panel">
          <h2>Analytics, cookies, and offline files</h2>
          <p>
            The current app code does not include an analytics tracker or
            advertising profile. The PWA may cache application files for offline
            use. Browser storage and cache are controlled by your device and
            browser.
          </p>
          <p>
            The site is hosted as a static site by GitHub Pages. The hosting
            provider may process standard connection and security logs under its
            own policies. Source publishers and the GitHub feedback form are
            separate services with their own privacy terms; reports submitted
            through public GitHub issues may be visible to anyone.
          </p>
        </section>
        <section className="info-panel">
          <h2>Changes to this policy</h2>
          <p>
            If sign-in, analytics, cloud storage, or another data practice is
            added, this page must be updated before that feature is offered. Do
            not upload personal or confidential documents to a public feedback
            issue.
          </p>
        </section>
      </main>
      <PublicFooter />
    </div>
  );
}
