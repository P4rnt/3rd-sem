"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { Session, User } from "@supabase/supabase-js";
import { isSupabaseConfigured, supabaseBrowser } from "@/lib/supabase/client";

export type LearnerProfile = {
  displayName: string;
  preferredLanguage: "en" | "hi" | "mix";
};

type AuthState = {
  /** `null` while the session is still being restored on first paint. */
  ready: boolean;
  configured: boolean;
  session: Session | null;
  user: User | null;
  profile: LearnerProfile | null;
  signOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
};

const AuthContext = createContext<AuthState | null>(null);

/**
 * Session provider.
 *
 * Nothing here invents a user: when Supabase env vars are missing the app runs
 * in demo mode with `configured: false`, and screens say so.
 */
export function AuthProvider({ children }: { children: React.ReactNode }) {
  const configured = isSupabaseConfigured();
  const [ready, setReady] = useState(!configured);
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<LearnerProfile | null>(null);

  const loadProfile = useCallback(async (user: User | null) => {
    if (!user || !isSupabaseConfigured()) {
      setProfile(null);
      return;
    }
    const supabase = supabaseBrowser();
    const { data } = await supabase
      .from("profiles")
      .select("display_name, preferred_language")
      .eq("id", user.id)
      .maybeSingle();
    setProfile({
      displayName:
        data?.display_name ??
        (user.email ? user.email.split("@")[0] : "Learner"),
      preferredLanguage:
        (data?.preferred_language as LearnerProfile["preferredLanguage"]) ?? "en",
    });
  }, []);

  useEffect(() => {
    if (!configured) return;
    const supabase = supabaseBrowser();
    let active = true;

    supabase.auth.getSession().then(({ data }) => {
      if (!active) return;
      setSession(data.session);
      setReady(true);
      void loadProfile(data.session?.user ?? null);
    });

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, nextSession) => {
        setSession(nextSession);
        setReady(true);
        void loadProfile(nextSession?.user ?? null);
      },
    );

    return () => {
      active = false;
      listener.subscription.unsubscribe();
    };
  }, [configured, loadProfile]);

  const signOut = useCallback(async () => {
    if (!configured) return;
    await supabaseBrowser().auth.signOut();
    setSession(null);
    setProfile(null);
  }, [configured]);

  const refreshProfile = useCallback(async () => {
    await loadProfile(session?.user ?? null);
  }, [loadProfile, session]);

  const value = useMemo<AuthState>(
    () => ({
      ready,
      configured,
      session,
      user: session?.user ?? null,
      profile,
      signOut,
      refreshProfile,
    }),
    [ready, configured, session, profile, signOut, refreshProfile],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthState {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside <AuthProvider>");
  }
  return context;
}
