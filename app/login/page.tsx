"use client";

import { signIn } from "@/lib/auth-client";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-black-50 px-4">
      <div className="w-full max-w-sm rounded-xl bg-blue p-8 text-center shadow-sm">
        <h1 className="text-2xl font-bold">Masuk</h1>
        <p className="mt-2 text-sm text-black-600">
          Masuk untuk menganalisis CV dan menyimpan riwayatmu.
        </p>
        <button
          onClick={() => signIn.social({ provider: "google", callbackURL: "/analyze" })}
          className="mt-6 w-full rounded-lg border border-gray-300 px-4 py-3 text-sm font-medium hover:bg-gray-50"
        >
          Masuk dengan Google
        </button>
      </div>
    </main>
  );
}