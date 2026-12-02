"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AnalysisResult from "@/components/AnalysisResult";
import CoverLetterPanel from "@/components/CoverLetterPanel";

type Result = {
  id: string;
  score: number;
  summary: string;
  strengths: string[];
  missingKeywords: string[];
  improvements: { section: string; suggestion: string }[];
};

export default function AnalyzePage() {
  const [file, setFile] = useState<File | null>(null);
  const [job, setJob] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<Result | null>(null);
  const [usage, setUsage] = useState<{ remaining: number; limit: number } | null>(null);

  useEffect(() => {
    fetch("/api/usage")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => d && setUsage(d))
      .catch(() => {});
  }, []);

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

  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">
      <div className="mx-auto max-w-3xl px-4 py-10">
        <h1 className="text-3xl font-bold">Asisten CV</h1>
        <p className="mt-2 text-gray-600">
          Upload CV (PDF) dan tempel deskripsi lowongan. AI akan menilai
          kecocokannya dan memberi saran perbaikan.
        </p>
        <Link
          href="/history"
          className="mt-1 inline-block text-sm text-blue-600 hover:underline"
        >
          Lihat riwayat analisis →
        </Link>

        <form
          onSubmit={handleSubmit}
          className="mt-8 space-y-5 rounded-xl bg-white p-6 shadow-sm"
        >
          <div>
            <label className="mb-1 block text-sm font-medium">
              CV (PDF, maks. 2 MB)
            </label>
            <input
              type="file"
              accept="application/pdf"
              onChange={(e) => setFile(e.target.files?.[0] ?? null)}
              className="block w-full text-sm file:mr-4 file:rounded-lg file:border-0 file:bg-blue-50 file:px-4 file:py-2 file:text-blue-700 hover:file:bg-blue-100"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">
              Deskripsi lowongan
            </label>
            <textarea
              value={job}
              onChange={(e) => setJob(e.target.value)}
              rows={7}
              placeholder="Tempel deskripsi dan kualifikasi lowongan di sini..."
              className="w-full rounded-lg border border-gray-300 p-3 text-sm outline-none focus:border-blue-500"
            />
            <p className="mt-1 text-xs text-gray-500">
              {job.length} karakter (minimal 50)
            </p>
          </div>

          {usage && (
            <p className="text-sm text-gray-600">
              Sisa analisis hari ini: <strong>{usage.remaining}</strong> dari{" "}
              {usage.limit}
            </p>
          )}

          <button
            type="submit"
            disabled={loading || usage?.remaining === 0}
            className="w-full rounded-lg bg-blue-600 px-4 py-3 font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Menganalisis... (bisa 10-30 detik)" : "Analisis CV"}
          </button>

          <p className="text-xs text-gray-500">
            CV-mu hanya dipakai untuk analisis dan dikirim ke layanan AI (Google
            Gemini). Jangan unggah CV yang memuat data sensitif. Kamu bisa
            menghapus data kapan saja di halaman Riwayat.
          </p>

          {error && (
            <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
              {error}
            </p>
          )}
        </form>

        {result && (
          <section className="mt-8 space-y-6 rounded-xl bg-white p-6 shadow-sm">
            <AnalysisResult
              score={result.score}
              summary={result.summary}
              strengths={result.strengths}
              missingKeywords={result.missingKeywords}
              improvements={result.improvements}
            />
            <div className="border-t pt-6">
              <CoverLetterPanel key={result.id} id={result.id} initialLetter={null} />
            </div>
            <Link
              href={`/history/${result.id}`}
              className="inline-block text-sm text-blue-600 hover:underline"
            >
              Buka di riwayat →
            </Link>
          </section>
        )}
      </div>
    </main>
  );
}