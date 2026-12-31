"use client";

import React, { useEffect, useState, type FormEvent } from "react";
import {
  ChevronDown,
  LogOut,
  Save,
  Settings,
  User,
  X,
} from "lucide-react";
import Image from "next/image";
import { useAuth } from "@/app/components/AuthProvider";
import { USER_ROLE_LABELS } from "@/lib/auth";
import { useToast } from "@/app/components/Toast";

export interface UserProfileDropdownProps {
  className?: string;
}

/**
 * Tombol profil user interaktif dengan dropdown menu.
 * - Avatar inisial nama atau foto profil
 * - Nama user & role/jabatan
 * - Chevron-down berputar saat dropdown terbuka
 * - Dropdown melayang dengan info user, divider, menu, dan tombol Logout
 * - Click outside & Escape untuk menutup dropdown
 * - Konfirmasi Logout via modal
 * - Mendukung Light & Dark Mode, responsif mobile
 */
export function UserProfileDropdown({ className }: UserProfileDropdownProps) {
  const { user, logout, updateProfile } = useAuth();
  const { showToast } = useToast();

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [isAccountSettings, setIsAccountSettings] = useState(false);
  const [profileName, setProfileName] = useState("");
  const [profileEmail, setProfileEmail] = useState("");
  const [profileUnit, setProfileUnit] = useState("");
  const [profileError, setProfileError] = useState("");
  const [logoutConfirmOpen, setLogoutConfirmOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (profileOpen) {
        setProfileOpen(false);
      } else if (dropdownOpen) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [dropdownOpen, profileOpen]);

  const openAccountDialog = (accountSettings: boolean) => {
    if (!user) return;
    setProfileName(user.name);
    setProfileEmail(user.email);
    setProfileUnit(user.unit);
    setProfileError("");
    setIsEditingProfile(accountSettings);
    setIsAccountSettings(accountSettings);
    setDropdownOpen(false);
    setProfileOpen(true);
  };

  const handleOpenProfile = () => openAccountDialog(false);
  const handleOpenAccountSettings = () => openAccountDialog(true);

  const handleCancelProfileEdit = () => {
    if (user) {
      setProfileName(user.name);
      setProfileEmail(user.email);
      setProfileUnit(user.unit);
    }
    setProfileError("");
    setIsEditingProfile(false);
    if (isAccountSettings) {
      setProfileOpen(false);
    }
  };

  const handleProfileSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!user) return;

    const name = profileName.trim();
    const email = profileEmail.trim().toLowerCase();
    const unit = profileUnit.trim();

    if (!name) {
      setProfileError("Nama wajib diisi.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setProfileError("Masukkan alamat email dengan format yang valid.");
      return;
    }
    if (!unit) {
      setProfileError("Unit atau divisi wajib diisi.");
      return;
    }

    try {
      updateProfile({ ...user, name, email, unit });
      setIsEditingProfile(false);
      setProfileError("");
      showToast({
        type: "success",
        title: isAccountSettings
          ? "Pengaturan akun diperbarui"
          : "Profil diperbarui",
        message: isAccountSettings
          ? "Perubahan pengaturan akun berhasil disimpan."
          : "Perubahan profil berhasil disimpan.",
        duration: 3000,
      });
      if (isAccountSettings) {
        setProfileOpen(false);
      }
    } catch {
      setProfileError(
        isAccountSettings
          ? "Pengaturan akun gagal disimpan. Silakan coba lagi."
          : "Profil gagal disimpan. Silakan coba lagi."
      );
    }
  };

  const handleLogoutClick = () => {
    setDropdownOpen(false);
    setLogoutConfirmOpen(true);
  };

  const handleConfirmLogout = () => {
    setLogoutConfirmOpen(false);
    showToast({
      type: "info",
      title: "Keluar",
      message: "Anda telah keluar dari sistem.",
      duration: 3000,
    });
    setTimeout(() => {
      logout();
    }, 800);
  };

  const initials = user?.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  const renderAvatar = (size: "sm" | "lg" = "sm") => {
    const cls =
      size === "lg"
        ? "w-10 h-10"
        : "w-8 h-8";
    if (user?.avatarUrl) {
      return (
        <Image
          src={user.avatarUrl}
          alt={user.name}
          className={`${cls} rounded-full object-cover shrink-0`}
          width={size === "lg" ? 40 : 32}
          height={size === "lg" ? 40 : 32}
          priority
        />
      );
    }
    return (
      <div
        className={`${cls} rounded-full overflow-hidden border border-white/40 flex items-center justify-center shrink-0 bg-primary text-primary-foreground font-medium text-sm`}
      >
        {initials}
      </div>
    );
  };

  return (
    <div className="relative inline-block">
      {/* Tombol Profil User */}
      <button
        onClick={() => setDropdownOpen((prev) => !prev)}
        aria-expanded={dropdownOpen}
        aria-label="Menu profil user"
        className={`flex items-center gap-2 bg-card border border-border rounded-full pl-1 pr-3 py-1 transition-all duration-200 hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-95 cursor-pointer ${className || ""}`}
      >
        {renderAvatar("sm")}
        <div className="hidden sm:flex flex-col items-start">
          <span className="text-[12px] font-semibold text-foreground leading-none">
            {user?.name}
          </span>
          <span className="text-[10px] text-muted-foreground leading-none truncate max-w-[120px]">
            {user ? USER_ROLE_LABELS[user.role] : ""}
          </span>
        </div>
        <ChevronDown
          className={`w-4 h-4 text-muted-foreground transition-transform duration-200 ${
            dropdownOpen ? "rotate-180" : ""
          }`}
          aria-hidden="true"
        />
      </button>

      {/* Dropdown Menu */}
      {dropdownOpen && (
        <div className="absolute right-0 mt-2 w-56 bg-card border border-border rounded-xl shadow-2xl z-50 transition-all duration-200 animate-fade-in">
          {/* Info User */}
          <div className="p-4 border-b border-border">
            <div className="flex items-center gap-3 mb-2">
              {renderAvatar("lg")}
              <div className="flex flex-col">
                <span className="text-sm font-semibold text-foreground">
                  {user?.name}
                </span>
                <span className="text-xs text-muted-foreground">
                  {user?.email}
                </span>
                {user && (
                  <span className="mt-1 text-xs font-medium text-primary">
                    {USER_ROLE_LABELS[user.role]}
                  </span>
                )}
              </div>
            </div>
            <p className="text-[11px] text-muted-foreground font-medium">
              {user?.unit}
            </p>
          </div>

          {/* Menu Item: Profil */}
          <button
            onClick={handleOpenProfile}
            className="flex items-center gap-3 w-full px-4 py-3 text-sm text-foreground hover:bg-accent hover:text-accent-foreground transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-95"
          >
            <User className="w-4 h-4 text-muted-foreground" />
            <span>Profil Saya</span>
          </button>

          {/* Menu Item: Pengaturan */}
          <button
            onClick={handleOpenAccountSettings}
            className="flex items-center gap-3 w-full px-4 py-3 text-sm text-foreground hover:bg-accent hover:text-accent-foreground transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-95"
          >
            <Settings className="w-4 h-4 text-muted-foreground" />
            <span>Pengaturan Akun</span>
          </button>

          {/* Divider */}
          <div className="h-px bg-border my-1" />

          {/* Menu Item: Logout (gaya khusus) */}
          <button
            onClick={handleLogoutClick}
            className="flex items-center gap-3 w-full px-4 py-3 text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/50 hover:text-red-700 dark:hover:text-red-300 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-red-500/20 active:scale-95"
          >
            <LogOut className="w-4 h-4" />
            <span>Keluar (Logout)</span>
          </button>
        </div>
      )}

      {profileOpen && user && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            aria-hidden="true"
            onClick={() => setProfileOpen(false)}
          />
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="profile-dialog-title"
            className="relative z-10 w-full max-w-lg rounded-2xl border border-border bg-card p-6 text-foreground shadow-2xl sm:p-8"
          >
            <div className="mb-6 flex items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                {renderAvatar("lg")}
                <div>
                  <h2
                    id="profile-dialog-title"
                    className="text-xl font-bold"
                  >
                    {isAccountSettings
                      ? "Pengaturan Akun"
                      : isEditingProfile
                        ? "Edit Profil"
                        : "Profil Saya"}
                  </h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {isAccountSettings
                      ? "Perbarui informasi akun yang sedang digunakan."
                      : isEditingProfile
                        ? "Perbarui informasi profil Anda."
                        : "Informasi akun yang sedang digunakan."}
                  </p>
                </div>
              </div>
              <button
                type="button"
                autoFocus
                onClick={() => setProfileOpen(false)}
                aria-label={
                  isAccountSettings ? "Tutup pengaturan akun" : "Tutup profil"
                }
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {isEditingProfile ? (
              <form onSubmit={handleProfileSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="profile-name"
                    className="mb-1.5 block text-sm font-medium"
                  >
                    Nama
                  </label>
                  <input
                    id="profile-name"
                    type="text"
                    required
                    maxLength={100}
                    value={profileName}
                    onChange={(event) => setProfileName(event.target.value)}
                    className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-ring/20"
                  />
                </div>
                <div>
                  <label
                    htmlFor="profile-email"
                    className="mb-1.5 block text-sm font-medium"
                  >
                    Email
                  </label>
                  <input
                    id="profile-email"
                    type="email"
                    required
                    maxLength={254}
                    value={profileEmail}
                    onChange={(event) => setProfileEmail(event.target.value)}
                    className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-ring/20"
                  />
                </div>
                <div>
                  <label
                    htmlFor="profile-unit"
                    className="mb-1.5 block text-sm font-medium"
                  >
                    Unit / Divisi
                  </label>
                  <input
                    id="profile-unit"
                    type="text"
                    required
                    maxLength={120}
                    value={profileUnit}
                    onChange={(event) => setProfileUnit(event.target.value)}
                    className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-ring/20"
                  />
                </div>
                <div className="rounded-lg border border-border bg-background px-3 py-2.5">
                  <p className="text-xs font-medium text-muted-foreground">
                    Peran (tidak dapat diubah)
                  </p>
                  <p className="mt-1 text-sm font-semibold">
                    {USER_ROLE_LABELS[user.role]}
                  </p>
                </div>
                {profileError && (
                  <p
                    role="alert"
                    className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-900/60 dark:bg-red-950/30 dark:text-red-300"
                  >
                    {profileError}
                  </p>
                )}
                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handleCancelProfileEdit}
                    className="rounded-lg px-4 py-2 text-sm font-medium text-foreground transition hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  >
                    <Save className="h-4 w-4" aria-hidden="true" />
                    Simpan
                  </button>
                </div>
              </form>
            ) : (
              <>
                <dl className="space-y-3">
                  <div className="rounded-xl border border-border bg-background p-4">
                    <dt className="text-xs font-medium text-muted-foreground">
                      Nama
                    </dt>
                    <dd className="mt-1 text-sm font-semibold">{user.name}</dd>
                  </div>
                  <div className="rounded-xl border border-border bg-background p-4">
                    <dt className="text-xs font-medium text-muted-foreground">
                      Email
                    </dt>
                    <dd className="mt-1 break-all text-sm font-semibold">
                      {user.email}
                    </dd>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-xl border border-border bg-background p-4">
                      <dt className="text-xs font-medium text-muted-foreground">
                        Peran
                      </dt>
                      <dd className="mt-1 text-sm font-semibold">
                        {USER_ROLE_LABELS[user.role]}
                      </dd>
                    </div>
                    <div className="rounded-xl border border-border bg-background p-4">
                      <dt className="text-xs font-medium text-muted-foreground">
                        Unit / Divisi
                      </dt>
                      <dd className="mt-1 text-sm font-semibold">
                        {user.unit}
                      </dd>
                    </div>
                  </div>
                </dl>
                <div className="mt-6 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setProfileOpen(false)}
                    className="rounded-lg px-4 py-2 text-sm font-medium text-foreground transition hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    Tutup
                  </button>
                </div>
              </>
            )}
          </section>
        </div>
      )}

      {/* Modal Konfirmasi Logout */}
      {logoutConfirmOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
            onClick={() => setLogoutConfirmOpen(false)}
          />
          {/* Kotak Konfirmasi */}
          <div
            className="relative z-10 bg-card border border-border rounded-2xl shadow-2xl w-full max-w-md p-6 mx-4 transition-all duration-200"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center text-red-600 dark:text-red-400">
                <LogOut className="w-4 h-4" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">
                Konfirmasi Keluar
              </h3>
            </div>
            <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
              Apakah Anda yakin ingin keluar dari sistem? Sesi Anda akan
              ditutup dan Anda akan diarahkan kembali ke halaman login.
            </p>
            <div className="flex items-center justify-end gap-3">
              <button
                onClick={() => setLogoutConfirmOpen(false)}
                className="px-4 py-2 rounded-lg text-sm font-medium text-foreground hover:bg-accent transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-95 cursor-pointer"
              >
                Batal
              </button>
              <button
                onClick={handleConfirmLogout}
                className="px-4 py-2 rounded-lg text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/50 hover:text-red-700 dark:hover:text-red-300 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-red-500/20 active:scale-95 cursor-pointer"
              >
                Ya, Keluar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
