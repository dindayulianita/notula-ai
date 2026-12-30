"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import {
  Anchor,
  ArrowRight,
  Eye,
  EyeOff,
  FileText,
  LoaderCircle,
  LockKeyhole,
  Mail,
  ShieldCheck,
} from "lucide-react";
import { ThemeToggle } from "@/app/components/ThemeToggle";
import { useAuth, type User } from "@/app/components/AuthProvider";
import { useToast } from "@/app/components/Toast";
import type { UserRole } from "@/lib/auth";

interface DemoAccount {
  user: User;
  password: string;
  access: string;
}

const DEMO_ACCOUNTS: DemoAccount[] = [
  {
    user: {
      id: "demo-admin",
      name: "Administrator KKP",
      email: "admin@kkp.go.id",
      role: "ADMIN",
      unit: "Seluruh Unit KKP",
    },
    password: "admin123",
    access: "Kelola pengguna, unit/divisi, konfigurasi, dan seluruh laporan.",
  },
  {
    user: {
      id: "demo-notulis",
      name: "Notulis KKP",
      email: "notulis@kkp.go.id",
      role: "NOTULIS",
      unit: "Divisi IT Biro Perencanaan",
    },
    password: "notulis123",
    access: "Upload .md, kelola hasil notulensi milik sendiri, dan export PDF.",
  },
  {
    user: {
      id: "demo-pimpinan",
      name: "Pimpinan KKP",
      email: "pimpinan@kkp.go.id",
      role: "PIMPINAN",
      unit: "Pimpinan KKP",
    },
    password: "pimpinan123",
    access: "Lihat ringkasan, rekomendasi, status tindak lanjut, dan export PDF.",
  },
];

const ROLE_ICONS: Record<UserRole, typeof ShieldCheck> = {
  ADMIN: ShieldCheck,
  NOTULIS: FileText,
  PIMPINAN: Anchor,
};

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const { showToast } = useToast();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const authenticate = async (
    account: Pick<DemoAccount, "user" | "password">,
    shouldRemember = rememberMe
  ) => {
    setErrorMessage("");
    setIsSubmitting(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 450));
      login(account.user, shouldRemember);
      showToast({
        type: "success",
        title: "Login berhasil",
        message: `Selamat datang, ${account.user.name} (${account.user.role === "ADMIN" ? "Admin" : account.user.role === "NOTULIS" ? "Notulis / Staf" : "Pimpinan / Manajer"})`,
        duration: 3500,
      });
      router.push("/");
    } catch {
      setErrorMessage(
        "Sesi tidak dapat disimpan di browser ini. Periksa pengaturan penyimpanan browser lalu coba lagi."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage("");

    const normalizedEmail = email.trim().toLowerCase();
    if (!normalizedEmail) {
      setErrorMessage("Email wajib diisi.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      setErrorMessage("Masukkan alamat email dengan format yang valid.");
      return;
    }
    if (!password) {
      setErrorMessage("Kata sandi wajib diisi.");
      return;
    }

    const account = DEMO_ACCOUNTS.find(
      ({ user, password: demoPassword }) =>
        user.email === normalizedEmail && demoPassword === password
    );

    if (!account) {
      setErrorMessage("Email atau kata sandi salah. Silakan periksa kembali.");
      return;
    }

    await authenticate(account);
  };

  return (
    <main className="min-h-screen bg-[#F8FAFC] text-[#0F294A] dark:bg-[#06101E] dark:text-slate-100 lg:grid lg:grid-cols-2">
      <aside className="relative hidden min-h-screen flex-col justify-between overflow-hidden bg-[#0B192C] px-12 py-10 text-white lg:flex xl:px-16">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full border border-white/10" />
        <div className="absolute -bottom-48 -left-40 h-[28rem] w-[28rem] rounded-full border border-white/10" />

        <div className="relative">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0284C7] shadow-lg shadow-black/20">
              <FileText className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xl font-bold tracking-tight">NotulaAI</p>
              <p className="text-xs text-slate-300">
                Kementerian Kelautan dan Perikanan
              </p>
            </div>
          </div>
        </div>

        <div className="relative my-16 max-w-xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-sky-300">
            Sistem Manajemen Notulensi
          </p>
          <h1 className="text-4xl font-bold leading-tight xl:text-5xl">
            Keputusan rapat lebih terarah, tindak lanjut lebih terpantau.
          </h1>
          <p className="mt-5 max-w-lg text-base leading-7 text-slate-300">
            Kelola notulensi, rangkuman, dan tindak lanjut rapat dalam satu
            ruang kerja yang mudah digunakan.
          </p>

          <div className="mt-10 space-y-4">
            {DEMO_ACCOUNTS.map(({ user, access }) => {
              const Icon = ROLE_ICONS[user.role];
              const roleName =
                user.role === "ADMIN"
                  ? "Admin"
                  : user.role === "NOTULIS"
                    ? "Notulis / Staf"
                    : "Pimpinan / Manajer";

              return (
                <div
                  key={user.role}
                  className="flex gap-4 rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm"
                >
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-sky-300">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="text-sm font-semibold">{roleName}</h2>
                    <p className="mt-1 text-xs leading-5 text-slate-300">
                      {access}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <p className="relative text-xs text-slate-400">
          © {new Date().getFullYear()} NotulaAI · Kementerian Kelautan dan
          Perikanan
        </p>
      </aside>

      <section className="relative flex min-h-screen items-center justify-center px-4 py-10 sm:px-8 lg:px-12">
        <div className="absolute right-5 top-5 sm:right-8 sm:top-8">
          <ThemeToggle />
        </div>

        <div className="w-full max-w-md">
          <div className="mb-7 flex items-center justify-center gap-3 lg:hidden">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0F294A] text-white dark:bg-[#0284C7]">
              <FileText className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="font-bold">NotulaAI</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Kementerian Kelautan dan Perikanan
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xl shadow-slate-900/5 dark:border-slate-700 dark:bg-[#0B192C] sm:p-8">
            <div className="mb-7">
              <h2 className="text-2xl font-bold tracking-tight">
                Selamat datang
              </h2>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                Masuk untuk melanjutkan ke ruang kerja NotulaAI.
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium"
                >
                  Email
                </label>
                <div className="relative">
                  <Mail
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                  />
                  <input
                    id="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="nama@kkp.go.id"
                    aria-invalid={Boolean(errorMessage)}
                    className="h-12 w-full rounded-lg border border-[#E2E8F0] bg-white pl-10 pr-4 text-sm outline-none transition focus:border-[#0284C7] focus:ring-2 focus:ring-[#0284C7]/20 dark:border-slate-700 dark:bg-[#0F1E33] dark:text-white dark:placeholder:text-slate-500"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="mb-2 block text-sm font-medium"
                >
                  Kata Sandi
                </label>
                <div className="relative">
                  <LockKeyhole
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                  />
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    required
                    autoComplete="current-password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="Masukkan kata sandi"
                    aria-invalid={Boolean(errorMessage)}
                    className="h-12 w-full rounded-lg border border-[#E2E8F0] bg-white pl-10 pr-12 text-sm outline-none transition focus:border-[#0284C7] focus:ring-2 focus:ring-[#0284C7]/20 dark:border-slate-700 dark:bg-[#0F1E33] dark:text-white dark:placeholder:text-slate-500"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((visible) => !visible)}
                    aria-label={
                      showPassword
                        ? "Sembunyikan kata sandi"
                        : "Tampilkan kata sandi"
                    }
                    className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-md text-slate-500 transition hover:bg-slate-100 hover:text-[#0F294A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] dark:hover:bg-slate-800 dark:hover:text-white"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Eye className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              <label className="flex w-fit cursor-pointer items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(event) => setRememberMe(event.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 accent-[#0F294A] focus:ring-[#0284C7] dark:accent-[#0284C7]"
                />
                Ingat saya
              </label>

              {errorMessage && (
                <p
                  role="alert"
                  className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-3 text-sm text-red-700 dark:border-red-900/60 dark:bg-red-950/30 dark:text-red-300"
                >
                  {errorMessage}
                </p>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#0F294A] px-4 text-sm font-semibold text-white transition hover:bg-[#1E3A8A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70 dark:bg-[#0284C7] dark:hover:bg-sky-600"
              >
                {isSubmitting ? (
                  <>
                    <LoaderCircle
                      className="h-4 w-4 animate-spin"
                      aria-hidden="true"
                    />
                    Memproses...
                  </>
                ) : (
                  <>
                    Masuk
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </>
                )}
              </button>
            </form>

            <div className="my-6 flex items-center gap-3">
              <div className="h-px flex-1 bg-slate-200 dark:bg-slate-700" />
              <span className="text-xs font-medium text-slate-400">
                atau gunakan akun demo
              </span>
              <div className="h-px flex-1 bg-slate-200 dark:bg-slate-700" />
            </div>

            <div className="space-y-2.5">
              {DEMO_ACCOUNTS.map(({ user, password: demoPassword }) => {
                const roleName =
                  user.role === "ADMIN"
                    ? "Admin"
                    : user.role === "NOTULIS"
                      ? "Notulis / Staf"
                      : "Pimpinan / Manajer";

                return (
                  <button
                    key={user.role}
                    type="button"
                    onClick={() => void authenticate({ user, password: demoPassword })}
                    disabled={isSubmitting}
                    className="group flex w-full items-center justify-between rounded-lg border border-[#E2E8F0] px-3.5 py-3 text-left transition hover:border-[#94A3B8] hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0284C7] disabled:cursor-not-allowed disabled:opacity-60 dark:border-slate-700 dark:hover:border-slate-500 dark:hover:bg-slate-800/60"
                  >
                    <span>
                      <span className="block text-sm font-semibold">
                        Masuk sebagai {roleName}
                      </span>
                      <span className="mt-0.5 block text-xs text-slate-500 dark:text-slate-400">
                        {user.email} · {demoPassword}
                      </span>
                    </span>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-[#0F294A] dark:group-hover:text-sky-300"
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>

            <p className="mt-5 flex items-center justify-center gap-1.5 text-center text-xs leading-5 text-slate-500 dark:text-slate-400">
              <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              Akun demo hanya untuk pengujian antarmuka.
            </p>
          </div>

          <p className="mt-6 text-center text-xs text-slate-500 dark:text-slate-400 lg:hidden">
            Kementerian Kelautan dan Perikanan
          </p>
        </div>
      </section>
    </main>
  );
}
