"use client";

import { createContext, useContext, useState, useEffect } from "react";
import { signInWithPopup, signOut } from "firebase/auth";
import type { VerdictType } from "@/data/mockScams";
import { saveProfileToDb, saveScanHistoryToDb } from "@/lib/scamooDb";
import { firebaseAuth, googleProvider } from "@/lib/firebase";

export interface ScanHistoryItem {
  id: string;
  query: string;
  detectedAs: string;
  verdict: VerdictType;
  trustScore: number;
  checkedAt: string;
}

export interface UserProfile {
  name: string;
  mobile: string;
  email: string;
  anonymousId: string;
  useAnonymousPublicly: boolean;
}

const ALIAS_PREFIXES = [
  "ShieldFox",
  "CyberOwl",
  "SafeHawk",
  "TrustWolf",
  "GuardLynx",
  "TruthBear",
];

function generateAnonymousId(): string {
  const prefix =
    ALIAS_PREFIXES[Math.floor(Math.random() * ALIAS_PREFIXES.length)];
  const num = Math.floor(1000 + Math.random() * 9000);
  return `${prefix}#${num}`;
}

interface AuthContextValue {
  user: string | null;
  profile: UserProfile | null;
  pendingGoogleUser: { email: string; name: string } | null;
  history: ScanHistoryItem[];
  startGoogleSignIn: (email?: string, name?: string) => boolean;
  signInWithFirebaseGoogle: (fallbackEmail?: string) => Promise<boolean>;
  completeOnboarding: (name: string, mobile: string) => void;
  cancelOnboarding: () => void;
  updateProfile: (updates: Partial<UserProfile>) => void;
  addScanHistory: (item: Omit<ScanHistoryItem, "id" | "checkedAt">) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue>({
  user: null,
  profile: null,
  pendingGoogleUser: null,
  history: [],
  startGoogleSignIn: () => false,
  signInWithFirebaseGoogle: async () => false,
  completeOnboarding: () => {},
  cancelOnboarding: () => {},
  updateProfile: () => {},
  addScanHistory: () => {},
  logout: () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [pendingGoogleUser, setPendingGoogleUser] = useState<{
    email: string;
    name: string;
  } | null>(null);
  const [history, setHistory] = useState<ScanHistoryItem[]>([]);

  useEffect(() => {
    try {
      const savedProfile = localStorage.getItem("scamoo_profile");
      if (savedProfile) {
        const parsed = JSON.parse(savedProfile);
        if (!parsed.anonymousId) {
          parsed.anonymousId = generateAnonymousId();
          parsed.useAnonymousPublicly = true;
          localStorage.setItem("scamoo_profile", JSON.stringify(parsed));
        }
        setProfile(parsed);
      }
      const savedHistory = localStorage.getItem("scamoo_scan_history");
      if (savedHistory) {
        setHistory(JSON.parse(savedHistory));
      }
    } catch {
      // ignore invalid storage
    }
  }, []);

  /**
   * Returns true if returning user was signed in immediately,
   * or false if first-time onboarding (Name & Mobile) is required.
   */
  function startGoogleSignIn(
    email = "tumok.user@gmail.com",
    name = "Tumok"
  ): boolean {
    const cleanEmail = email.trim().toLowerCase();
    try {
      const savedMapRaw = localStorage.getItem("scamoo_google_users");
      const savedMap: Record<string, UserProfile> = savedMapRaw
        ? JSON.parse(savedMapRaw)
        : {};
      if (savedMap[cleanEmail]?.mobile) {
        const existing = savedMap[cleanEmail];
        setProfile(existing);
        setPendingGoogleUser(null);
        localStorage.setItem("scamoo_profile", JSON.stringify(existing));
        return true;
      }
    } catch {
      // ignore
    }

    setPendingGoogleUser({ email: cleanEmail, name });
    return false;
  }

  async function signInWithFirebaseGoogle(
    fallbackEmail = "tumok.user@gmail.com"
  ): Promise<boolean> {
    try {
      const cred = await signInWithPopup(firebaseAuth, googleProvider);
      const email = cred.user.email || fallbackEmail;
      const name = cred.user.displayName || email.split("@")[0] || "User";
      return startGoogleSignIn(email, name);
    } catch {
      // Fallback if popup blocked or Google provider not enabled in Firebase Console yet
      return startGoogleSignIn(
        fallbackEmail,
        fallbackEmail.split("@")[0] || "User"
      );
    }
  }

  function completeOnboarding(name: string, mobile: string) {
    if (!pendingGoogleUser) return;
    const cleanName = name.trim() || pendingGoogleUser.name;
    const cleanMobile = mobile.trim();
    if (!cleanMobile) return;

    const nextProfile: UserProfile = {
      name: cleanName,
      mobile: cleanMobile,
      email: pendingGoogleUser.email,
      anonymousId: generateAnonymousId(),
      useAnonymousPublicly: true,
    };

    setProfile(nextProfile);
    setPendingGoogleUser(null);
    localStorage.setItem("scamoo_profile", JSON.stringify(nextProfile));
    void saveProfileToDb(nextProfile);

    try {
      const savedMapRaw = localStorage.getItem("scamoo_google_users");
      const savedMap: Record<string, UserProfile> = savedMapRaw
        ? JSON.parse(savedMapRaw)
        : {};
      savedMap[nextProfile.email] = nextProfile;
      localStorage.setItem("scamoo_google_users", JSON.stringify(savedMap));
    } catch {
      // ignore
    }
  }

  function cancelOnboarding() {
    setPendingGoogleUser(null);
  }

  function updateProfile(updates: Partial<UserProfile>) {
    setProfile((prev) => {
      if (!prev) return prev;
      const next = { ...prev, ...updates };
      localStorage.setItem("scamoo_profile", JSON.stringify(next));
      void saveProfileToDb(next);
      try {
        const savedMapRaw = localStorage.getItem("scamoo_google_users");
        const savedMap: Record<string, UserProfile> = savedMapRaw
          ? JSON.parse(savedMapRaw)
          : {};
        if (next.email) savedMap[next.email] = next;
        localStorage.setItem("scamoo_google_users", JSON.stringify(savedMap));
      } catch {
        // ignore
      }
      return next;
    });
  }

  function addScanHistory(item: Omit<ScanHistoryItem, "id" | "checkedAt">) {
    const entry: ScanHistoryItem = {
      ...item,
      id: `hist-${Date.now()}`,
      checkedAt: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };
    setHistory((prev) => {
      const next = [entry, ...prev].slice(0, 30);
      localStorage.setItem("scamoo_scan_history", JSON.stringify(next));
      return next;
    });
    if (profile?.email) {
      void saveScanHistoryToDb(profile.email, entry);
    }
  }

  function logout() {
    setProfile(null);
    setPendingGoogleUser(null);
    localStorage.removeItem("scamoo_profile");
    localStorage.removeItem("scamoo_user");
    void signOut(firebaseAuth).catch(() => {});
  }

  return (
    <AuthContext.Provider
      value={{
        user: profile?.name ?? null,
        profile,
        pendingGoogleUser,
        history,
        startGoogleSignIn,
        signInWithFirebaseGoogle,
        completeOnboarding,
        cancelOnboarding,
        updateProfile,
        addScanHistory,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
