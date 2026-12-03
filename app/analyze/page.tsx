"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Clock,
  FileText,
  Loader2,
  Sparkles,
  UploadCloud,
  X,
} from "lucide-react";
import AnalysisResult from "@/components/AnalysisResult";
import CoverLetterPanel from "@/components/CoverLetterPanel";
import { btnPrimaryLg, card, inputBase } from "@/lib/ui";

type Result = {
  id: string;
  score: number;
  summary: string;
  strengths: string[];
  missingKeywords: string[];
  improvements: { section: string; suggestion: string }[];
};

const MAX_SIZE = 2 * 1024 * 1024;

export default function AnalyzePage() {
  const [file, setFile] = useState<File | null>(null);
  const [job, setJob] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<Result | null>(null);
  const [usage, setUsage] = useState<{ remaining: number; limit: number } | null>(null);
  const [dragging, setDragging] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const resultRef = useRef<HTMLElement>(null);

  useEffect(() => {
    fetch("/api/usage")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => d && setUsage(d))
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (result) {
      resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [result]);

  function pickFile(f: File | null) {
    setError(null);
    if (!f) return;
    if (f.type !== "application/pdf") {
      setError("File harus berformat PDF.");
      return;
    }
    if (f.size > MAX_SIZE) {
      setError("Ukuran file maksimal 2 MB.");
      return;
    }
    setFile(f);
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!file) {
      setError("Pilih file CV (PDF) terlebih dahulu.");
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const body = new FormData();
      body.append("cv", file);
      body.append("job", job);

      const res = await fetch("/api/analyze", { method: "POST", body });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Terjadi kesalahan.");

      setResult(data);
      if (typeof data.remaining === "number") {
        setUsage((u) => (u ? { ...u, remaining: data.remaining } : u));
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Terjadi kesalahan.");
    } finally {
      setLoading(false);
    }
  }

  const quotaEmpty = usage?.remaining === 0;

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Analisis CV</h1>
          <p className="mt-2 text-muted">
            Upload CV (PDF) dan tempel deskripsi lowongan. AI akan menilai
            kecocokannya dan memberi saran perbaikan.
          </p>
        </div>
        <Link
          href="/history"
          className="hidden shrink-0 items-center gap-1.5 text-sm font-medium text-accent-text hover:underline sm:inline-flex"
        >
          <Clock className="h-4 w-4" />
          Riwayat
        </Link>
      </div>

      <form onSubmit={handleSubmit} className={`${card} mt-8 space-y-6`}>
        {/* Area unggah CV */}
        <div>
          <label className="mb-2 block text-sm font-medium">
            CV (PDF, maks. 2 MB)
          </label>

          <input
            ref={inputRef}
            type="file"
            accept="application/pdf"
            className="hidden"
            onChange={(e) => {
              pickFile(e.target.files?.[0] ?? null);
              e.target.value = "";
            }}
          />

          {file ? (
            <div className="flex items-center gap-3 rounded-xl border border-line bg-surface-muted p-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-strong text-accent-text">
                <FileText className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{file.name}</p>
                <p className="text-xs text-subtle">
                  {Math.max(1, Math.round(file.size / 1024))} KB
                </p>
              </div>
              <button
                type="button"
                onClick={() => setFile(null)}
                aria-label="Hapus file"
                className="rounded-lg p-2 text-subtle transition hover:bg-line hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              onDragOver={(e) => {
                e.preventDefault();
                setDragging(true);
              }}
              onDragLeave={() => setDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragging(false);
                pickFile(e.dataTransfer.files?.[0] ?? null);
              }}
              className={`flex w-full flex-col items-center gap-2 rounded-xl border-2 border-dashed px-4 py-10 text-center transition ${
                dragging
                  ? "border-indigo-500 bg-accent-soft"
                  : "border-slate-300 hover:border-indigo-400 hover:bg-surface-muted dark:border-slate-600"
              }`}
            >
              <UploadCloud className="h-8 w-8 text-accent-text" />
              <span className="text-sm font-medium">
                Klik untuk memilih file, atau seret ke sini
              </span>
              <span className="text-xs text-subtle">Format PDF, maksimal 2 MB</span>
            </button>
          )}
        </div>

        {/* Deskripsi lowongan */}
        <div>
          <label htmlFor="job" className="mb-2 block text-sm font-medium">
            Deskripsi lowongan
          </label>
          <textarea
            id="job"
            value={job}
            onChange={(e) => setJob(e.target.value)}
            rows={7}
            placeholder="Tempel deskripsi dan kualifikasi lowongan di sini..."
            className={inputBase}
          />
          <p
            className={`mt-1 text-xs ${
              job.length > 0 && job.length < 50 ? "text-amber-600 dark:text-amber-400" : "text-subtle"
            }`}
          >
            {job.length} karakter (minimal 50)
          </p>
        </div>

        {usage && (
          <p
            className={`text-sm ${
              quotaEmpty ? "text-red-600 dark:text-red-400" : "text-muted"
            }`}
          >
            Sisa analisis hari ini: <strong>{usage.remaining}</strong> dari{" "}
            {usage.limit}
          </p>
        )}

        <button
          type="submit"
          disabled={loading || quotaEmpty}
          className={`${btnPrimaryLg} w-full`}
        >
          {loading ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : (
            <Sparkles className="h-5 w-5" />
          )}
          {loading ? "Menganalisis... (bisa 10-30 detik)" : "Analisis CV"}
        </button>

        <p className="text-xs text-subtle">
          CV-mu hanya dipakai untuk analisis dan dikirim ke layanan AI (Google
          Gemini). Jangan unggah CV yang memuat data sensitif. Kamu bisa
          menghapus data kapan saja di halaman Riwayat.
        </p>

        {error && (
          <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700 dark:bg-red-950 dark:text-red-300">
            {error}
          </p>
        )}
      </form>

      {result && (
        <section ref={resultRef} className={`${card} mt-8 scroll-mt-24 space-y-8`}>
          <AnalysisResult
            score={result.score}
            summary={result.summary}
            strengths={result.strengths}
            missingKeywords={result.missingKeywords}
            improvements={result.improvements}
          />
          <div className="border-t border-line pt-6">
            <CoverLetterPanel key={result.id} id={result.id} initialLetter={null} />
          </div>
          <Link
            href={`/history/${result.id}`}
            className="inline-block text-sm font-medium text-accent-text hover:underline"
          >
            Buka di riwayat →
          </Link>
        </section>
      )}
    </main>
  );
}