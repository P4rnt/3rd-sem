"use client";

import { usePathname, useRouter } from "next/navigation";
import { ArrowUpRight, Bell, LogOut, Search } from "lucide-react";
import { footerNav, isActivePath, mobileNav, primaryNav } from "@/lib/app-nav";
import { sitePath } from "@/lib/site-path";
import { useAuth } from "@/lib/supabase/auth-provider";

/**
 * Signed-in app shell: sidebar on desktop, bottom tab bar on mobile.
 *
 * Shows the real session when Supabase is configured, and falls back to a
 * clearly-labelled demo state when it is not. It never fakes an account.
 */
export function AppShell({
  children,
  demo = false,
}: {
  children: React.ReactNode;
  demo?: boolean;
}) {
  const pathname = usePathname() ?? "/dashboard";
  const clean = pathname.replace(/\/$/, "") || "/dashboard";
  const router = useRouter();
  const { configured, ready, user, profile, signOut } = useAuth();

  const signedIn = Boolean(user);
  const showDemoNote = demo && !signedIn;

  async function handleSignOut() {
    await signOut();
    router.push(sitePath("/login/"));
  }

  return (
    <div className="sx-shell">
      <aside className="sx-sidebar" aria-label="App navigation">
        <a className="sx-brand" href={sitePath("/")}>
          <img src={sitePath("/icon.svg")} alt="" width="40" height="40" />
          <span>
            <strong>3rd-sem</strong>
            <small>Padho · Seekho · Aage badho</small>
          </span>
        </a>

        {signedIn ? (
          <div className="sx-user-card">
            <span className="sx-user-avatar" aria-hidden>
              {(profile?.displayName ?? user?.email ?? "L").charAt(0).toUpperCase()}
            </span>
            <span className="sx-user-meta">
              <b>{profile?.displayName ?? "Learner"}</b>
              <small>Cloud sync on</small>
            </span>
          </div>
        ) : (
          <a className="sx-user-card sx-user-card--guest" href={sitePath("/login/")}>
            <span className="sx-user-avatar" aria-hidden>
              ?
            </span>
            <span className="sx-user-meta">
              <b>{ready ? "Not signed in" : "Checking…"}</b>
              <small>
                {showDemoNote ? "Demo data only" : "Sign in to save progress"}
              </small>
            </span>
          </a>
        )}

        {showDemoNote && (
          <p className="sx-note sx-note--sage" style={{ fontSize: 12 }}>
            <span>
              <b>Demo data.</b> Progress, streaks and league points are sample
              values in this browser.
            </span>
          </p>
        )}

        {primaryNav.map((group) => (
          <nav key={group.caption} aria-label={group.caption}>
            <p className="sx-nav-caption">{group.caption}</p>
            <div className="sx-nav">
              {group.items.map((item) => (
                <a
                  key={item.href}
                  className="sx-nav-link"
                  href={sitePath(item.href)}
                  aria-current={isActivePath(clean, item.href) ? "page" : undefined}
                >
                  <item.icon size={18} strokeWidth={2.2} aria-hidden />
                  <span>{item.label}</span>
                  {item.badge && <span className="sx-nav-badge">{item.badge}</span>}
                </a>
              ))}
            </div>
          </nav>
        ))}

        <div className="sx-nav-caption">Account</div>
        <div className="sx-nav">
          {footerNav.map((item) => (
            <a
              key={item.href}
              className="sx-nav-link"
              href={sitePath(item.href)}
              aria-current={isActivePath(clean, item.href) ? "page" : undefined}
            >
              <item.icon size={18} strokeWidth={2.2} aria-hidden />
              <span>{item.label}</span>
            </a>
          ))}
          {signedIn && (
            <button className="sx-nav-link sx-nav-button" onClick={handleSignOut}>
              <LogOut size={18} strokeWidth={2.2} aria-hidden />
              <span>Sign out</span>
            </button>
          )}
        </div>

        <div className="sx-sidebar-foot">
          <a href={sitePath("/onboarding/")}>
            Choose your track <ArrowUpRight size={13} />
          </a>
          <span>Independent project. Not the official board website.</span>
          {configured && (
            <span className="sx-pill" style={{ justifySelf: "start" }}>
              Supabase live
            </span>
          )}
        </div>
      </aside>

      <div className="sx-main">
        <div className="sx-topbar">
          <label className="sx-search">
            <Search size={17} aria-hidden />
            <input
              type="search"
              placeholder="Search subject, unit or code…"
              aria-label="Search curriculum"
            />
          </label>
          <a
            className="sx-icon-btn"
            href={sitePath("/profile/")}
            aria-label="Notifications"
          >
            <Bell size={18} aria-hidden />
          </a>
          {signedIn ? (
            <span className="sx-pill sx-pill--live">Signed in</span>
          ) : (
            <a className="sx-btn sx-btn--sm sx-btn--primary" href={sitePath("/login/")}>
              Sign in
            </a>
          )}
        </div>

        {children}

        <nav className="sx-mobile-nav" aria-label="Mobile navigation">
          {mobileNav.map((item) => (
            <a
              key={item.href}
              href={sitePath(item.href)}
              aria-current={isActivePath(clean, item.href) ? "page" : undefined}
            >
              <item.icon size={19} strokeWidth={2.2} aria-hidden />
              <span>{item.label}</span>
            </a>
          ))}
        </nav>
      </div>
    </div>
  );
}
