"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";

export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  unit: string;
  avatarUrl?: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (user: User) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const STORAGE_KEY = "notula_auth_session";

const DEFAULT_USER: User = {
  id: "1",
  name: "Dinda Yulianita",
  email: "dinda.yulianita@kkp.go.id",
  role: "Administrator",
  unit: "Divisi IT Biro Perencanaan",
  avatarUrl: undefined,
};

/**
 * Mengelola sesi autentikasi user dengan localStorage.
 *
 * Pendekatan yang aman untuk hydration:
 * - `user` diinisialisasi sebagai `null` pada server DAN client (tidak membaca
 *   localStorage di lazy initializer, sehingga HTML awal identik antara server & client).
 * - `mountedRef` menandai apakah React sudah montasi di sisi klien.
 * - `useEffect` hanya digunakan untuk membaca localStorage setelah montasi
 *   dan sinkronisasi ke localStorage saat user berubah.
 */
export function AuthProvider({ children }: { children: ReactNode }) {
  // Nilai awal identik untuk server & client: null
  const [user, setUser] = useState<User | null>(null);
  const mountedRef = useRef(false);

  // Setelah montasi: baca localStorage sekali, lalu sinkronisasi saat user berubah
  useEffect(() => {
    mountedRef.current = true;

    // Baca sesi dari localStorage hanya pada klien setelah montasi
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setUser(JSON.parse(stored) as User);
      } else {
        // Sesi default untuk demonstrasi
        localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_USER));
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setUser(DEFAULT_USER);
      }
    } catch {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setUser(null);
    }
  }, []);

  // Sinkronisasi user ke localStorage saat berubah (hanya setelah montasi)
  useEffect(() => {
    if (!mountedRef.current) return;
    try {
      if (user) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // abaikan
    }
  }, [user]);

  const router = useRouter();

  const login = useCallback((nextUser: User) => {
    setUser(nextUser);
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    router.push("/login");
  }, [router]);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: !!user,
      login,
      logout,
    }),
    [user, login, logout]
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
