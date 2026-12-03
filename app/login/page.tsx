"use client";

import { useState } from "react";
import Link from "next/link";
import { Loader2 } from "lucide-react";
import { signIn } from "@/lib/auth-client";
import { btnSecondaryLg } from "@/lib/ui";
import Logo from "@/components/Logo";

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.1a6.6 6.6 0 0 1 0-4.2V7.06H2.18a11 11 0 0 0 0 9.88l3.66-2.84z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38z"
      />
    </svg>
  );
}

export default function LoginPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleGoogle() {
    setLoading(true);
    setError(null);
    try {
      const { error: authError } = await signIn.social({
        provider: "google",
        callbackURL: "/analyze",
      });
      if (authError) {
        setError("Gagal memulai login. Coba lagi.");
        setLoading(false);
      }
      // Kalau berhasil, browser otomatis diarahkan ke Google
    } catch {
      setError("Gagal memulai login. Coba lagi.");
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-linear-to-b from-accent-soft via-background to-background px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-line bg-surface p-8 text-center shadow-sm">
        <Logo className="mx-auto h-14 w-14" />
        <h1 className="mt-5 text-2xl font-bold tracking-tight">
          Masuk ke Asisten CV
        </h1>
        <p className="mt-2 text-sm text-muted">
          Masuk untuk menganalisis CV, membuat surat lamaran, dan menyimpan
          riwayatmu.
        </p>

        <button
          onClick={handleGoogle}
          disabled={loading}
          className={`${btnSecondaryLg} mt-8 w-full`}
        >
          {loading ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : (
            <GoogleIcon />
          )}
          {loading ? "Mengalihkan..." : "Masuk dengan Google"}
        </button>

        {error && (
          <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700 dark:bg-red-950 dark:text-red-300">
            {error}
          </p>
        )}

        <p className="mt-6 text-xs text-subtle">
          Kami hanya memakai nama dan email akun Google untuk membuat akunmu.
        </p>
        <Link
          href="/demo"
          className="mt-4 inline-block text-sm font-medium text-accent-text hover:underline"
        >
          Lihat contoh hasil dulu →
        </Link>
      </div>
    </main>
  );
}