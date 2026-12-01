"use client";

import { useState } from "react";

type Result = {
  id: string;
  score: number;
  summary: string;
  strengths: string[];
  missingKeywords: string[];
  improvements: { section: string; suggestion: string }[];
};

function scoreColor(score: number) {
  if (score >= 75) return "text-green-600 border-green-500";
  if (score >= 50) return "text-amber-600 border-amber-500";
  return "text-red-600 border-red-500";
}

export default function AnalyzePage() {
  const [file, setFile] = useState<File | null>(null);
  const [job, setJob] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<Result | null>(null);
  const [letter, setLetter] = useState<string | null>(null);
  const [letterLoading, setLetterLoading] = useState(false);
  const [letterError, setLetterError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!file) {
      setError("Pilih file CV (PDF) terlebih dahulu.");
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);
    setLetter(null);
    setLetterError(null);

    try {
      const body = new FormData();
      body.append("cv", file);
      body.append("job", job);

      const res = await fetch("/api/analyze", { method: "POST", body });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Terjadi kesalahan.");
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Terjadi kesalahan.");
    } finally {
      setLoading(false);
    }
  }

  async function handleLetter() {
  if (!result) return;
  setLetterLoading(true);
  setLetterError(null);

  try {
    const res = await fetch("/api/cover-letter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: result.id }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error ?? "Terjadi kesalahan.");
    setLetter(data.coverLetter);
  } catch (err) {
    setLetterError(err instanceof Error ? err.message : "Terjadi kesalahan.");
  } finally {
    setLetterLoading(false);
  }
}

async function handleCopy() {
  if (!letter) return;
  await navigator.clipboard.writeText(letter);
  setCopied(true);
  setTimeout(() => setCopied(false), 2000);
}

  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">
      <div className="mx-auto max-w-3xl px-4 py-10">
        <h1 className="text-3xl font-bold">Asisten CV</h1>
        <p className="mt-2 text-gray-600">
          Upload CV (PDF) dan tempel deskripsi lowongan. AI akan menilai
          kecocokannya dan memberi saran perbaikan.
        </p>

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

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-blue-600 px-4 py-3 font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Menganalisis... (bisa 10-30 detik)" : "Analisis CV"}
          </button>

          {error && (
            <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
              {error}
            </p>
          )}
        </form>

        {result && (
          <section className="mt-8 space-y-6 rounded-xl bg-white p-6 shadow-sm">
            <div className="flex items-center gap-5">
              <div
                className={`flex h-24 w-24 shrink-0 items-center justify-center rounded-full border-4 text-3xl font-bold ${scoreColor(result.score)}`}
              >
                {result.score}
              </div>
              <div>
                <h2 className="text-xl font-semibold">Skor kecocokan</h2>
                <p className="mt-1 text-sm text-gray-600">{result.summary}</p>
              </div>
            </div>

            <div>
              <h3 className="mb-2 font-semibold">Kekuatan</h3>
              <ul className="list-disc space-y-1 pl-5 text-sm">
                {result.strengths.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-2 font-semibold">Kata kunci yang kurang</h3>
              {result.missingKeywords.length === 0 ? (
                <p className="text-sm text-gray-500">Tidak ada. Bagus!</p>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {result.missingKeywords.map((k, i) => (
                    <span
                      key={i}
                      className="rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-800"
                    >
                      {k}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div>
              <h3 className="mb-2 font-semibold">Saran perbaikan</h3>
              <div className="space-y-3">
                {result.improvements.map((item, i) => (
                  <div key={i} className="rounded-lg bg-gray-50 p-3 text-sm">
                    <p className="font-medium">{item.section}</p>
                    <p className="mt-1 text-gray-700">{item.suggestion}</p>
                  </div>
                ))}
              </div>
            </div>
              <div className="border-t pt-6">
                <h3 className="mb-2 font-semibold">Surat lamaran</h3>

                {!letter && (
                  <button
                    onClick={handleLetter}
                    disabled={letterLoading}
                    className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {letterLoading ? "Membuat surat..." : "Buat surat lamaran"}
                  </button>
                )}

                {letterError && (
                  <p className="mt-3 rounded-lg bg-red-50 p-3 text-sm text-red-700">
                    {letterError}
                  </p>
                )}

                {letter && (
                  <div className="space-y-3">
                    <textarea
                      value={letter}
                      onChange={(e) => setLetter(e.target.value)}
                      rows={14}
                      className="w-full rounded-lg border border-gray-300 p-3 text-sm leading-relaxed outline-none focus:border-blue-500"
                    />
                    <div className="flex items-center gap-3">
                      <button
                        onClick={handleCopy}
                        className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
                      >
                        {copied ? "Tersalin!" : "Salin surat"}
                      </button>
                      <p className="text-xs text-gray-500">
                        Periksa dan ganti bagian dalam [kurung siku] sebelum dikirim.
                      </p>
                    </div>
                  </div>
                )}
              </div>
          </section>
        )}
      </div>
    </main>
  );
}