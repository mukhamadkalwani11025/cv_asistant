"use client";

import { useState } from "react";
import { Check, Copy, Loader2, Mail } from "lucide-react";
import { btnPrimary, btnSecondary, inputBase } from "@/lib/ui";

export default function CoverLetterPanel({
  id,
  initialLetter,
}: {
  id: string;
  initialLetter: string | null;
}) {
  const [letter, setLetter] = useState(initialLetter);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  async function generate() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/cover-letter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Terjadi kesalahan.");
      setLetter(data.coverLetter);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Terjadi kesalahan.");
    } finally {
      setLoading(false);
    }
  }

  async function copy() {
    if (!letter) return;
    await navigator.clipboard.writeText(letter);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div>
      <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-subtle">
        Surat lamaran
      </h3>

      {!letter && (
        <button onClick={generate} disabled={loading} className={btnPrimary}>
          {loading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Mail className="h-4 w-4" />
          )}
          {loading ? "Membuat surat..." : "Buat surat lamaran"}
        </button>
      )}

      {error && (
        <p className="mt-3 rounded-lg bg-red-50 p-3 text-sm text-red-700 dark:bg-red-950 dark:text-red-300">
          {error}
        </p>
      )}

      {letter && (
        <div className="space-y-3">
          <textarea
            value={letter}
            onChange={(e) => setLetter(e.target.value)}
            rows={14}
            className={`${inputBase} leading-relaxed`}
          />
          <div className="flex flex-wrap items-center gap-3">
            <button onClick={copy} className={btnSecondary}>
              {copied ? (
                <Check className="h-4 w-4" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
              {copied ? "Tersalin!" : "Salin surat"}
            </button>
            <p className="text-xs text-subtle">
              Periksa dan ganti bagian dalam [kurung siku] sebelum dikirim.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}