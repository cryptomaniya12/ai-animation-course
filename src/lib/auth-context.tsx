"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { getSupabaseClient, isSupabaseConfigured } from "./supabase";

export interface UserProfile {
  id: string;
  email: string;
  name: string;
}

interface AuthContextValue {
  user: UserProfile | null;
  isEnrolled: boolean;
  loading: boolean;
  isDemoMode: boolean;
  signUp: (name: string, email: string, password: string) => Promise<{ error?: string }>;
  signIn: (email: string, password: string) => Promise<{ error?: string }>;
  signOut: () => Promise<void>;
  markEnrolled: (paymentId?: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const DEMO_USER_KEY = "aikahani_demo_user";
const DEMO_ACCOUNTS_KEY = "aikahani_demo_accounts";
const DEMO_ENROLLED_KEY = "aikahani_demo_enrolled";

interface DemoAccount {
  id: string;
  name: string;
  email: string;
  password: string;
}

function getDemoAccounts(): DemoAccount[] {
  try {
    const raw = localStorage.getItem(DEMO_ACCOUNTS_KEY);
    return raw ? (JSON.parse(raw) as DemoAccount[]) : [];
  } catch {
    return [];
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isEnrolled, setIsEnrolled] = useState(false);
  const [loading, setLoading] = useState(true);

  const isDemoMode = !isSupabaseConfigured;

  useEffect(() => {
    let active = true;

    async function init() {
      const supabase = getSupabaseClient();
      if (!supabase) {
        try {
          const savedUser = localStorage.getItem(DEMO_USER_KEY);
          const savedEnrolled = localStorage.getItem(DEMO_ENROLLED_KEY);
          if (savedUser && active) {
            const parsed = JSON.parse(savedUser) as UserProfile;
            setUser(parsed);
            setIsEnrolled(savedEnrolled === parsed.email);
          }
        } catch {
          // ignore localStorage errors
        }
        if (active) setLoading(false);
        return;
      }

      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (session?.user && active) {
        const profile: UserProfile = {
          id: session.user.id,
          email: session.user.email ?? "",
          name:
            (session.user.user_metadata?.name as string) ||
            session.user.email?.split("@")[0] ||
            "Creator",
        };
        setUser(profile);
        await checkEnrollment(session.user.id);
      }
      if (active) setLoading(false);

      const {
        data: { subscription },
      } = supabase.auth.onAuthStateChange(async (_event, nextSession) => {
        if (!active) return;
        if (nextSession?.user) {
          setUser({
            id: nextSession.user.id,
            email: nextSession.user.email ?? "",
            name:
              (nextSession.user.user_metadata?.name as string) ||
              nextSession.user.email?.split("@")[0] ||
              "Creator",
          });
          await checkEnrollment(nextSession.user.id);
        } else {
          setUser(null);
          setIsEnrolled(false);
        }
      });

      return () => {
        subscription.unsubscribe();
      };
    }

    async function checkEnrollment(userId: string) {
      const supabase = getSupabaseClient();
      if (!supabase) return;
      const { data } = await supabase
        .from("enrollments")
        .select("id")
        .eq("user_id", userId)
        .eq("status", "paid")
        .maybeSingle();
      if (active) setIsEnrolled(Boolean(data));
    }

    init();

    return () => {
      active = false;
    };
  }, []);

  async function signUp(name: string, email: string, password: string) {
    const supabase = getSupabaseClient();
    if (!supabase) {
      const cleanEmail = email.trim().toLowerCase();
      const accounts = getDemoAccounts();
      const existing = accounts.find((acc) => acc.email === cleanEmail);
      if (existing) {
        return {
          error: "Ye email pehle se registered hai. Kripya Log In karein.",
        };
      }
      const newAccount: DemoAccount = {
        id: `demo_${Date.now()}`,
        email: cleanEmail,
        name: name.trim() || cleanEmail.split("@")[0],
        password,
      };
      localStorage.setItem(
        DEMO_ACCOUNTS_KEY,
        JSON.stringify([...accounts, newAccount])
      );
      const demoUser: UserProfile = {
        id: newAccount.id,
        email: newAccount.email,
        name: newAccount.name,
      };
      localStorage.setItem(DEMO_USER_KEY, JSON.stringify(demoUser));
      setUser(demoUser);
      setIsEnrolled(localStorage.getItem(DEMO_ENROLLED_KEY) === demoUser.email);
      return {};
    }

    const { data, error } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: { data: { name: name.trim() } },
    });

    if (error) return { error: error.message };
    if (data.user && !data.session) {
      return {
        error:
          "Confirmation email bheja gaya hai! Apna inbox check karke verify karein, fir Login karein.",
      };
    }
    return {};
  }

  async function signIn(email: string, password: string) {
    const supabase = getSupabaseClient();
    if (!supabase) {
      const cleanEmail = email.trim().toLowerCase();
      const accounts = getDemoAccounts();
      const matched = accounts.find((acc) => acc.email === cleanEmail);
      if (!matched) {
        return {
          error:
            "Is email se koi account nahi mila. Pehle Sign Up tab par jakar account banayein!",
        };
      }
      if (matched.password !== password) {
        return { error: "Galat password! Kripya sahi password daalein." };
      }
      const demoUser: UserProfile = {
        id: matched.id,
        email: matched.email,
        name: matched.name,
      };
      localStorage.setItem(DEMO_USER_KEY, JSON.stringify(demoUser));
      setUser(demoUser);
      setIsEnrolled(localStorage.getItem(DEMO_ENROLLED_KEY) === cleanEmail);
      return {};
    }

    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    if (error) return { error: error.message };
    return {};
  }

  async function signOut() {
    const supabase = getSupabaseClient();
    if (!supabase) {
      localStorage.removeItem(DEMO_USER_KEY);
      setUser(null);
      setIsEnrolled(false);
      return;
    }
    await supabase.auth.signOut();
    setUser(null);
    setIsEnrolled(false);
  }

  async function markEnrolled(paymentId?: string) {
    if (!user) return;
    const supabase = getSupabaseClient();
    if (!supabase) {
      localStorage.setItem(DEMO_ENROLLED_KEY, user.email);
      setIsEnrolled(true);
      return;
    }
    const { error } = await supabase.from("enrollments").upsert(
      {
        user_id: user.id,
        email: user.email,
        payment_id: paymentId || "razorpay_verified",
        status: "paid",
      },
      { onConflict: "user_id" }
    );
    if (error) {
      console.error("Failed to save enrollment:", error.message);
    }
    setIsEnrolled(true);
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isEnrolled,
        loading,
        isDemoMode,
        signUp,
        signIn,
        signOut,
        markEnrolled,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return ctx;
}
