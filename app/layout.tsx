import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/app/components/ThemeProvider";
import { ToastProvider } from "@/app/components/Toast";
import { AuthProvider } from "@/app/components/AuthProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "NotulaAI — Kementerian Kelautan dan Perikanan",
  description: "Sistem manajemen notula rapat berbasis AI",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        {/* Skrip inisialisasi tema berjalan SEBELUM React hydrasi untuk mencegah flashing/flicker saat reload */}
        <script
          id="theme-init"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{
            __html: `
              (function(){
                try{
                  var key="notula-theme",
                      stored=localStorage.getItem(key),
                      dark=false;
                  if(stored==="dark"){ dark=true; }
                  else if(stored==="light"){ dark=false; }
                  else{ dark=window.matchMedia("(prefers-color-scheme: dark)").matches; }
                  if(dark){ document.documentElement.classList.add("dark"); }
                }catch(e){}
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <ThemeProvider>
          <ToastProvider>
            <AuthProvider>{children}</AuthProvider>
          </ToastProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
