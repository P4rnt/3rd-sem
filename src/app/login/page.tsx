"use client";

import { useState } from "react";
import { sitePath } from "@/lib/site-path";
import { isSupabaseConfigured, supabaseBrowser } from "@/lib/supabase/client";
import { Mail, Lock, ArrowRight, CircleAlert, Info } from "lucide-react";
import { TrackDoodle } from "@/components/track-doodle";

/**
 * Sign-in with an honest failure mode.
 *
 * When Supabase env vars are present this calls `signInWithOtp`/password
 * against the configured project. When they are absent it says so instead of
 * faking a session — no mock login that would look real to a student.
 */
export default function LoginPage() {
  const configured = isSupabaseConfigured();
  const [mode, setMode] = useState<"password" | "magic">("password");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState<"idle" | "busy" | "sent" | "error">("idle");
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
        setStatus("sent");
        setMessage("Check your inbox for a sign-in link.");
        return;
      }
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (error) throw error;
      window.location.href = sitePath("/dashboard");
    } catch (error) {
      setStatus("error");
      setMessage(
        error instanceof Error ? error.message : "Sign-in failed. Try again.",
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
          Welcome <span className="sx-hl">back</span>
        </h1>
        <p className="sx-lede">
          Apna progress, streak aur league position — sab ek jagah.
        </p>

        {!configured && (
          <div className="sx-note sx-note--danger" style={{ marginBottom: 18 }}>
            <CircleAlert size={17} aria-hidden style={{ flex: "0 0 auto" }} />
            <p>
              <b>Auth not configured.</b> Add{" "}
              <code>NEXT_PUBLIC_SUPABASE_URL</code> and{" "}
              <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> to enable sign-in. The
              form stays disabled so no fake session is created.
            </p>
          </div>
        )}

        <form onSubmit={submit}>
          <div className="sx-chips" style={{ marginBottom: 18 }}>
            <button
              type="button"
              className="sx-chip"
              aria-pressed={mode === "password" ? "true" : "false"}
              onClick={() => setMode("password")}
            >
              Password
            </button>
            <button
              type="button"
              className="sx-chip"
              aria-pressed={mode === "magic" ? "true" : "false"}
              onClick={() => setMode("magic")}
            >
              Magic link
            </button>
          </div>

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

          {mode === "password" && (
            <label className="sx-field">
              <span>Password</span>
              <input
                type="password"
                required
                autoComplete="current-password"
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
              "Signing in…"
            ) : mode === "magic" ? (
              <>
                <Mail size={15} /> Send sign-in link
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
          No account yet?{" "}
          <a href={sitePath("/onboarding")}>
            <b>Start with your track →</b>
          </a>
        </p>
      </div>

      <div className="sx-auth-right">
        <div className="sx-auth-art">
          <TrackDoodle className="sx-auth-doodle" />
          <p className="sx-hand" style={{ fontSize: 26 }}>
            “Roz 20 minute — semester ke end tak sab clear.”
          </p>
          <ul className="sx-checklist">
            <li>Unit maps from the official syllabus</li>
            <li>Progress that survives a reload</li>
            <li>Honest “planned” labels, always</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
