import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import AnalysisResult from "@/components/AnalysisResult";
import {
  demoAnalysis,
  demoCoverLetter,
  demoCvSummary,
  demoJob,
} from "@/lib/demo-data";
import { btnPrimaryLg, card } from "@/lib/ui";

export const metadata = { title: "Contoh hasil | Asisten CV" };

export default function DemoPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-text hover:underline"
      >
        <ArrowLeft className="h-4 w-4" />
        Kembali ke beranda
      </Link>
      <h1 className="mb-4 mt-2 text-3xl font-bold tracking-tight">
        Contoh hasil analisis
      </h1>

      <p className="mb-6 rounded-xl bg-amber-50 p-4 text-sm text-amber-800 dark:bg-amber-950 dark:text-amber-200">
        Ini hanya contoh dengan data fiktif, bukan hasil dari CV sungguhan.
        Hasil nyata dibuat oleh AI saat kamu menganalisis CV-mu sendiri.
      </p>

      <div className="space-y-6">
        <section className={card}>
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-subtle">
            Masukan contoh
          </h2>
          <p className="text-sm font-medium">Ringkasan CV</p>
          <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-muted">
            {demoCvSummary.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          <details className="mt-4">
            <summary className="cursor-pointer text-sm font-medium">
              Deskripsi lowongan
            </summary>
            <p className="mt-2 whitespace-pre-wrap text-sm text-muted">{demoJob}</p>
          </details>
        </section>

        <section className={card}>
          <AnalysisResult
            score={demoAnalysis.score}
            summary={demoAnalysis.summary}
            strengths={demoAnalysis.strengths}
            missingKeywords={demoAnalysis.missingKeywords}
            improvements={demoAnalysis.improvements}
          />
        </section>

        <section className={card}>
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-subtle">
            Contoh surat lamaran
          </h2>
          <div className="whitespace-pre-wrap rounded-xl border border-line bg-surface-muted p-4 text-sm leading-relaxed">
            {demoCoverLetter}
          </div>
        </section>

        <section className="rounded-2xl bg-accent-soft p-8 text-center">
          <h2 className="text-xl font-semibold">Coba dengan CV-mu sendiri</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted">
            Masuk dengan Google, upload CV, dan dapatkan analisis serta surat
            lamaran untuk lowongan yang kamu incar.
          </p>
          <Link href="/analyze" className={`${btnPrimaryLg} mt-6`}>
            Mulai sekarang
            <ArrowRight className="h-4 w-4" />
          </Link>
        </section>
      </div>
    </main>
  );
}