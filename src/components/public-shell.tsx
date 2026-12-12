"use client";

import { useState } from "react";
import { ArrowUp, ChevronRight, Menu, X } from "lucide-react";
import { pilotCatalogPath, sitePath } from "@/lib/site-path";

export function PublicHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const home = sitePath("/");
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="public-header" id="top">
      <div className="public-header-inner">
        <a className="public-brand" href={home} aria-label="3rd-sem home">
          <img
            src={sitePath("/brand-logo.svg")}
            alt="3rd-sem"
            width="178"
            height="46"
          />
        </a>
        <button
          className="public-menu-toggle"
          type="button"
          aria-label={
            menuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={menuOpen}
          aria-controls="public-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav
          className={`public-navigation ${menuOpen ? "is-open" : ""}`}
          id="public-navigation"
          aria-label="Main navigation"
        >
          <a href={`${home}#learning-paths`} onClick={closeMenu}>
            Learning paths
          </a>
          <a href={`${home}#how-it-works`} onClick={closeMenu}>
            How it works
          </a>
          <a href={`${home}#content-promise`} onClick={closeMenu}>
            Content promise
          </a>
          <a
            className="public-header-cta"
            href={pilotCatalogPath}
            onClick={closeMenu}
          >
            Explore courses <ChevronRight size={15} />
          </a>
        </nav>
      </div>
    </header>
  );
}

export function PublicFooter() {
  const home = sitePath("/");

  return (
    <footer className="public-footer">
      <div className="public-footer-grid">
        <div className="public-footer-brand">
          <a
            className="public-footer-logo"
            href={home}
            aria-label="3rd-sem home"
          >
            <img src={sitePath("/icon.svg")} alt="" width="38" height="38" />
            <span>3rd-sem</span>
          </a>
          <p>A learning home for every next step.</p>
          <small>
            Clear course maps, visible source notes, and lesson review before
            publication.
          </small>
        </div>
        <div className="public-footer-column">
          <h2>Learning paths</h2>
          <a href={`${home}#learning-paths`}>
            School &amp; NCERT · Classes 8–12
          </a>
          <a href={`${home}#learning-paths`}>JEE/IIT &amp; NEET · Planned</a>
          <a href={pilotCatalogPath}>Diploma · Current pilot</a>
          <a href={`${home}#learning-paths`}>College &amp; beyond · Planned</a>
        </div>
        <div className="public-footer-column">
          <h2>About &amp; review</h2>
          <a href={`${home}#how-it-works`}>How it works</a>
          <a href={`${home}#content-promise`}>Sources &amp; review approach</a>
          <a href={sitePath("/about/sources-and-review/")}>Source directory</a>
        </div>
        <div className="public-footer-column public-footer-pilot">
          <h2>Current pilot</h2>
          <a href={pilotCatalogPath}>Bihar SBTE · Mechanical</a>
          <span>Semester III · Course map available</span>
          <span className="public-pilot-status">
            <i aria-hidden="true" /> Lesson review pending
          </span>
          <a
            href={sitePath("/SOFTWARE-LICENSE.txt")}
            target="_blank"
            rel="noreferrer"
          >
            MIT software license
          </a>
          <span>Project developer: Prashant Kumar</span>
        </div>
      </div>
      <div className="public-footer-bottom">
        <span>
          © 2026 3rd-sem · Independent learning project · No board or
          institution affiliation implied
        </span>
        <a href="#top">
          Back to top <ArrowUp size={14} />
        </a>
      </div>
    </footer>
  );
}
