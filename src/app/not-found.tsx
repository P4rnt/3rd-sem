import { ArrowLeft } from "lucide-react";
import { PublicFooter, PublicHeader } from "@/components/public-shell";
import { pilotCatalogPath, sitePath } from "@/lib/site-path";

export default function NotFound() {
  return (
    <div className="public-page">
      <PublicHeader />
      <main className="public-main info-page not-found-page">
        <p className="public-eyebrow">404 · PAGE NOT FOUND</p>
        <h1>Yeh page nahi mila.</h1>
        <p className="public-lede">
          Link purana ho sakta hai. 3rd-sem ke current Mechanical Semester III
          course maps se continue karo.
        </p>
        <div className="not-found-actions">
          <a className="info-action" href={pilotCatalogPath}>
            Open 9 course maps
          </a>
          <a className="info-secondary-link" href={sitePath("/")}>
            <ArrowLeft size={14} /> Back to home
          </a>
        </div>
      </main>
      <PublicFooter />
    </div>
  );
}
