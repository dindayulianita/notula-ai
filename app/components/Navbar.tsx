"use client";

import React, { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  FileText,
  Upload,
  BarChart3,
  List,
  CheckCircle2,
  File,
  Menu,
  X,
} from "lucide-react";
import { ThemeToggle } from "@/app/components/ThemeToggle";
import { UserProfileDropdown } from "@/app/components/UserProfileDropdown";
import { useAuth } from "@/app/components/AuthProvider";
import { USER_ROLE_NAV_ACCESS } from "@/lib/auth";

/**
 * Navbar utama NotulaAI.
 * - Sticky top bar dengan logo NotulaAI + ikon dokumen
 * - Menu navigasi: Dashboard, Dokumen, Upload, Laporan, Tindak Lanjut
 * - Indikator aktif pada route yang sedang dibuka
 * - Tombol toggle Light / Dark Mode
 * - Bagian Profil Pengguna dengan dropdown (nama, role, unit, logout)
 * - ToastContainer untuk notifikasi global
 * - Tema dark mode dan toggle light/dark support
 */
export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, isAuthenticated } = useAuth();

  const navItems = [
    { href: "/", label: "Dashboard", icon: BarChart3 },
    { href: "/documents", label: "Dokumen", icon: FileText },
    { href: "/upload", label: "Upload", icon: Upload },
    { href: "/reports", label: "Laporan", icon: List },
    { href: "/action-items", label: "Tindak Lanjut", icon: CheckCircle2 },
  ];
  const visibleNavItems = user
    ? navItems.filter((item) =>
        USER_ROLE_NAV_ACCESS[user.role].includes(item.href)
      )
    : [];

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  // Jika belum terautentikasi, sembunyikan navbar (tampilkan halaman login)
  if (!isAuthenticated || !user) {
    return null;
  }

  return (
    <>
      {/* ================= STICKY NAVBAR ================= */}
      <header
        className="sticky top-0 z-40 h-[72px] bg-surface border-b border-border px-4 md:px-6 flex items-center justify-between transition-colors duration-200"
      >
        {/* Kiri: Logo + Tombol Menu Mobile */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Buka menu navigasi"
            className="lg:hidden p-2 rounded-lg bg-card border border-border text-foreground hover:text-primary hover:bg-accent transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-95 cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>

          {/* Logo NotulaAI */}
          <div
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => router.push("/")}
          >
            <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center shadow-sm flex-shrink-0">
              <File className="w-5 h-5 text-primary-foreground" />
            </div>
            <div className="leading-tight">
              <h1 className="text-[17px] font-bold tracking-tight text-foreground">
                NotulaAI
              </h1>
              <p className="text-[11px] text-muted-foreground hidden sm:block">
                Kementerian Kelautan dan Perikanan
              </p>
            </div>
          </div>
        </div>

        {/* Kanan: Tema Toggle & Profil Pengguna */}
        <div className="flex items-center gap-2 md:gap-3">
          <ThemeToggle />
          <UserProfileDropdown />
        </div>
      </header>

      <aside
        aria-label="Navigasi utama"
        className="fixed bottom-0 left-0 top-[72px] z-30 hidden w-64 flex-col border-r border-border bg-card lg:flex"
      >
        <nav className="space-y-1 p-4">
          {visibleNavItems.map((item) => {
            const active = isActive(item.href);
            const Icon = item.icon;
            return (
              <button
                key={item.href}
                onClick={() => router.push(item.href)}
                aria-current={active ? "page" : undefined}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left font-medium transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  active
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-accent hover:text-foreground"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </aside>

      {/* ================= MOBILE MENU OVERLAY ================= */}
      {mobileMenuOpen && (
        <div
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 bg-slate-900/60 z-30 lg:hidden backdrop-blur-sm"
        />
      )}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-30 lg:hidden flex flex-col bg-card border-l border-border shadow-2xl transform transition-transform duration-300"
          style={{ transform: "translateX(0)" }}
        >
          <div className="p-4 border-b border-border flex items-center justify-between">
            <h3 className="text-lg font-bold text-foreground">Menu</h3>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 rounded-md text-muted-foreground hover:bg-accent hover:text-foreground transition-colors cursor-pointer"
              aria-label="Tutup menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <nav className="p-4 space-y-1">
            {visibleNavItems.map((item) => {
              const active = isActive(item.href);
              const Icon = item.icon;
              return (
                <button
                  key={item.href}
                  onClick={() => {
                    router.push(item.href);
                    setMobileMenuOpen(false);
                  }}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg font-medium transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                    active
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-accent hover:text-foreground"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
          <div className="p-4 border-t border-border">
            <ThemeToggle />
            <UserProfileDropdown className="mt-3" />
          </div>
        </div>
      )}
    </>
  );
}
