"use client";

import { useState } from "react";
import { ArrowUp, ChevronRight, Menu, X } from "lucide-react";
import { pilotCatalogPath, sitePath } from "@/lib/site-path";

export function PublicHeader({
  showPrimaryCta = true,
}: {
  showPrimaryCta?: boolean;
}) {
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
            Study paths
          </a>
          <a href={`${home}#how-it-works`} onClick={closeMenu}>
            How it works
          </a>
          <a href={`${home}#content-promise`} onClick={closeMenu}>
            Sources &amp; rights
          </a>
          <a href={sitePath("/dashboard/")} onClick={closeMenu}>
            Dashboard
          </a>
          {showPrimaryCta && (
            <a
              className="public-header-cta"
              href={`${home}#learning-paths`}
              onClick={closeMenu}
            >
              Choose a path <ChevronRight size={15} />
            </a>
          )}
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
          <p>Syllabus maps, seedhe aur saaf.</p>
          <small>Live aur planned content ka status alag dikhaya gaya hai.</small>
        </div>
        <div className="public-footer-column public-footer-pilot">
          <h2>Current pilot</h2>
          <a href={pilotCatalogPath}>Mechanical · Semester III syllabus maps</a>
          <span>Bihar SBTE source · 9 maps · independent project</span>
          <a href={sitePath("/about/sources-and-review/")}>
            Sources &amp; rights
          </a>
        </div>
        <div className="public-footer-column">
          <h2>About 3rd-sem</h2>
          <a href={sitePath("/about/")}>About the project</a>
          <a href={sitePath("/whats-new/")}>What’s new</a>
          <a href={sitePath("/faq/")}>FAQ</a>
          <a href={sitePath("/contact/")}>Feedback &amp; contact</a>
        </div>
        <div className="public-footer-column">
          <h2>Policies</h2>
          <a href={sitePath("/privacy/")}>Privacy policy</a>
          <a href={sitePath("/terms/")}>Terms of use</a>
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
