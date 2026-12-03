import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Asisten CV | Analisis CV dan Surat Lamaran dengan AI",
  description:
    "Upload CV dan deskripsi lowongan, dapatkan skor kecocokan, saran perbaikan, dan draft surat lamaran dengan bantuan AI.",
  openGraph: {
    title: "Asisten CV | Analisis CV dan Surat Lamaran dengan AI",
    description:
      "Upload CV dan deskripsi lowongan, dapatkan skor kecocokan, saran perbaikan, dan draft surat lamaran dengan bantuan AI.",
    siteName: "Asisten CV",
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Asisten CV | Analisis CV dan Surat Lamaran dengan AI",
    description:
      "Upload CV dan deskripsi lowongan, dapatkan skor kecocokan, saran perbaikan, dan draft surat lamaran dengan bantuan AI.",
  },
};
// Menentukan tema sebelum halaman tampil, supaya tidak berkedip
const themeScript = `(function(){try{var t=localStorage.getItem('theme');var d=t?t==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.classList.toggle('dark',d);}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full flex flex-col">
        <Navbar />
        {children}
      </body>
    </html>
  );
}