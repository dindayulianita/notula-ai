"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import { USER_ROLE_LABELS, type UserRole } from "@/lib/auth";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  unit: string;
  avatarUrl?: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (user: User, rememberMe?: boolean) => void;
  updateProfile: (user: User) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const STORAGE_KEY = "notula_auth_session";

function isUser(value: unknown): value is User {
  if (!value || typeof value !== "object") return false;
  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.id === "string" &&
    typeof candidate.name === "string" &&
    typeof candidate.email === "string" &&
    typeof candidate.unit === "string" &&
    typeof candidate.role === "string" &&
    Object.prototype.hasOwnProperty.call(USER_ROLE_LABELS, candidate.role)
  );
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();

  useEffect(() => {
    try {
      const stored =
        localStorage.getItem(STORAGE_KEY) ??
        sessionStorage.getItem(STORAGE_KEY);

      if (!stored) return;

      const parsed: unknown = JSON.parse(stored);
      if (isUser(parsed)) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setUser(parsed);
      } else {
        localStorage.removeItem(STORAGE_KEY);
        sessionStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      localStorage.removeItem(STORAGE_KEY);
      sessionStorage.removeItem(STORAGE_KEY);
    }
  }, []);

  const login = useCallback((nextUser: User, rememberMe = true) => {
    if (rememberMe) {
      sessionStorage.removeItem(STORAGE_KEY);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextUser));
    } else {
      localStorage.removeItem(STORAGE_KEY);
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(nextUser));
    }
    setUser(nextUser);
  }, []);

  const updateProfile = useCallback((nextUser: User) => {
    const storedUser = JSON.stringify(nextUser);
    if (localStorage.getItem(STORAGE_KEY) !== null) {
      localStorage.setItem(STORAGE_KEY, storedUser);
    } else if (sessionStorage.getItem(STORAGE_KEY) !== null) {
      sessionStorage.setItem(STORAGE_KEY, storedUser);
    } else {
      throw new Error("Sesi pengguna tidak ditemukan.");
    }
    setUser(nextUser);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    sessionStorage.removeItem(STORAGE_KEY);
    setUser(null);
    router.replace("/login");
  }, [router]);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: !!user,
      login,
      updateProfile,
      logout,
    }),
    [user, login, updateProfile, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth harus digunakan di dalam AuthProvider");
  }
  return ctx;
}
