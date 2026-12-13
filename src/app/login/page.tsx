"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { sitePath } from "@/lib/site-path";
import { supabaseBrowser } from "@/lib/supabase/client";
import { useAuth } from "@/lib/supabase/auth-provider";
import { Mail, Lock, ArrowRight, CircleAlert, Info, UserRound } from "lucide-react";
import { StudentMeditate, DoodlePencil } from "@/components/illustrations";

type Mode = "signin" | "signup" | "magic";

/**
 * Real Supabase auth.
 *
 * - signin/signup: email + password against the configured project.
 * - magic: passwordless email link.
 * When env vars are missing the form is disabled and says why; no mock session
 * is ever created.
 */
export default function LoginPage() {
  const router = useRouter();
  const { configured, ready, user } = useAuth();
  const [mode, setMode] = useState<Mode>("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [status, setStatus] = useState<"idle" | "busy" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!configured) return;
    setStatus("busy");
    setMessage("");

    try {
      const supabase = supabaseBrowser();

      if (mode === "magic") {
        const { error } = await supabase.auth.signInWithOtp({
          email,
          options: { emailRedirectTo: window.location.origin },
        });
        if (error) throw error;
        setStatus("done");
        setMessage("Sign-in link bhej diya. Apna inbox check karein.");
        return;
      }

      if (mode === "signup") {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: { data: { display_name: displayName || email.split("@")[0] } },
        });
        if (error) throw error;
        if (data.session) {
          router.push(sitePath("/onboarding/"));
          return;
        }
        setStatus("done");
        setMessage(
          "Account ban gaya. Confirmation email par click karke sign in karein.",
        );
        return;
      }

      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      router.push(sitePath("/dashboard/"));
    } catch (error) {
      setStatus("error");
      setMessage(
        error instanceof Error ? error.message : "Kuch galat hua. Phir try karein.",
      );
    }
  }

  return (
    <div className="sx-auth">
      <div className="sx-auth-left">
        <a className="sx-brand" href={sitePath("/")} style={{ borderBottom: 0 }}>
          <img src={sitePath("/icon.svg")} alt="" width="40" height="40" />
          <span>
            <strong>3rd-sem</strong>
            <small>Padho · Seekho · Aage badho</small>
          </span>
        </a>

        <h1 className="sx-display" style={{ fontSize: "clamp(32px,4vw,46px)" }}>
          {mode === "signup" ? "Account" : "Welcome"}{" "}
          <span className="sx-hl">{mode === "signup" ? "banayein" : "back"}</span>
        </h1>
        <p className="sx-lede">
          Progress, streak aur league — sab aapke account ke saath sync honge.
        </p>

        {!configured && (
          <div className="sx-note sx-note--danger" style={{ marginBottom: 18 }}>
            <CircleAlert size={17} aria-hidden style={{ flex: "0 0 auto" }} />
            <p>
              <b>Supabase not configured.</b> Add{" "}
              <code>NEXT_PUBLIC_SUPABASE_URL</code> and{" "}
              <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code>. The form stays
              disabled so no fake session is created.
            </p>
          </div>
        )}

        {ready && user && (
          <div className="sx-note sx-note--sage" style={{ marginBottom: 18 }}>
            <Info size={16} aria-hidden style={{ flex: "0 0 auto" }} />
            <p>
              Already signed in as <b>{user.email}</b>.{" "}
              <a href={sitePath("/dashboard/")}>Open dashboard →</a>
            </p>
          </div>
        )}

        <form onSubmit={submit}>
          <div className="sx-chips" style={{ marginBottom: 18 }}>
            {(
              [
                ["signin", "Sign in"],
                ["signup", "New account"],
                ["magic", "Magic link"],
              ] as const
            ).map(([value, label]) => (
              <button
                key={value}
                type="button"
                className="sx-chip"
                aria-pressed={mode === value ? "true" : "false"}
                onClick={() => {
                  setMode(value);
                  setStatus("idle");
                  setMessage("");
                }}
              >
                {label}
              </button>
            ))}
          </div>

          {mode === "signup" && (
            <label className="sx-field">
              <span>Display name (leaderboard par dikhega)</span>
              <input
                type="text"
                autoComplete="nickname"
                value={displayName}
                onChange={(event) => setDisplayName(event.target.value)}
                placeholder="Aarav K."
                disabled={!configured}
                maxLength={40}
              />
            </label>
          )}

          <label className="sx-field">
            <span>Email</span>
            <input
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
              disabled={!configured}
            />
          </label>

          {mode !== "magic" && (
            <label className="sx-field">
              <span>Password {mode === "signup" && "(min 6 characters)"}</span>
              <input
                type="password"
                required
                minLength={6}
                autoComplete={mode === "signup" ? "new-password" : "current-password"}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="••••••••"
                disabled={!configured}
              />
            </label>
          )}

          <button
            className="sx-btn sx-btn--primary"
            type="submit"
            disabled={!configured || status === "busy"}
            style={{ width: "100%", marginTop: 6 }}
          >
            {status === "busy" ? (
              "Please wait…"
            ) : mode === "magic" ? (
              <>
                <Mail size={15} /> Send sign-in link
              </>
            ) : mode === "signup" ? (
              <>
                <UserRound size={15} /> Create account
              </>
            ) : (
              <>
                <Lock size={15} /> Sign in <ArrowRight size={15} />
              </>
            )}
          </button>

          {message && (
            <div
              className={`sx-note ${status === "error" ? "sx-note--danger" : "sx-note--sage"}`}
              style={{ marginTop: 16 }}
              role="status"
            >
              <Info size={16} aria-hidden style={{ flex: "0 0 auto" }} />
              <p>{message}</p>
            </div>
          )}
        </form>

        <p className="sx-row-sub" style={{ marginTop: 18 }}>
          Track chunna hai?{" "}
          <a href={sitePath("/onboarding/")}>
            <b>Onboarding se shuru karein →</b>
          </a>
        </p>
      </div>

      <div className="sx-auth-right sx-auth-right--lilac">
        <div className="sx-auth-art">
          <StudentMeditate className="sx-auth-doodle" title="Student meditating" />
          <DoodlePencil className="sx-auth-doodle-small" />
          <p className="sx-hand" style={{ fontSize: 26 }}>
            “Roz 20 minute — semester ke end tak sab clear.”
          </p>
          <ul className="sx-checklist">
            <li>Progress cloud me save hota hai</li>
            <li>Ek account, multiple education profiles</li>
            <li>Sirf display name public hota hai</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
