import { Suspense } from "react";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { prisma } from "@/lib/db";
import { getSession } from "@/lib/session";
import { card } from "@/lib/ui";
import type { CvAnalysis } from "@/lib/ai";
import AnalysisResult from "@/components/AnalysisResult";
import CoverLetterPanel from "@/components/CoverLetterPanel";
import DeleteAnalysisButton from "@/components/DeleteAnalysisButton";

const dateFormat = new Intl.DateTimeFormat("id-ID", {
  dateStyle: "long",
  timeStyle: "short",
  timeZone: "Asia/Jakarta",
});

async function Detail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const session = await getSession();
  if (!session) redirect("/login");

  // Hanya mengambil data milik user yang login
  const analysis = await prisma.analysis.findFirst({
    where: { id, userId: session.user.id },
  });
  if (!analysis) notFound();

  const result = analysis.result as unknown as CvAnalysis;

  return (
    <div className="space-y-6">
      <p className="text-sm text-subtle">{dateFormat.format(analysis.createdAt)}</p>

      <section className={card}>
        <AnalysisResult
          score={analysis.score}
          summary={result.summary}
          strengths={result.strengths}
          missingKeywords={result.missingKeywords}
          improvements={result.improvements}
        />
      </section>

      <section className={card}>
        <CoverLetterPanel id={analysis.id} initialLetter={analysis.coverLetter} />
      </section>

      <details className={`${card} group`}>
        <summary className="cursor-pointer text-sm font-semibold uppercase tracking-wide text-subtle">
          Deskripsi lowongan
        </summary>
        <p className="mt-3 whitespace-pre-wrap text-sm text-muted">
          {analysis.jobText}
        </p>
      </details>

      <DeleteAnalysisButton id={analysis.id} />
    </div>
  );
}

export default function HistoryDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <Link
        href="/history"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-text hover:underline"
      >
        <ArrowLeft className="h-4 w-4" />
        Kembali ke riwayat
      </Link>
      <h1 className="mb-6 mt-2 text-3xl font-bold tracking-tight">Detail analisis</h1>
      <Suspense fallback={<p className="text-subtle">Memuat...</p>}>
        <Detail params={params} />
      </Suspense>
    </main>
  );
}