"use client";

import type { ReactNode } from "react";
import { Suspense } from "react";
import { Navbar } from "@/app/components/Navbar";
import { useAuth } from "@/app/components/AuthProvider";

export function AppShell({ children }: { children: ReactNode }) {
  // ClassName statis untuk menghindari hydration mismatch.
  // Sidebar (lg:pl-64) ditampilkan selalu pada layar lebar,
  // hanya visibilitas kontennya yang mengikuti autentikasi.
  const className = "flex-1 lg:pl-64";

  return (
    <>
      <Suspense fallback={<div className="h-[72px] w-full" />}>
        <Navbar />
      </Suspense>
      <div className={className}>
        {children}
      </div>
    </>
  );
}
