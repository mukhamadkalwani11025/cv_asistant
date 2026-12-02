import { Suspense } from "react";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { getSession } from "@/lib/session";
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
      <p className="text-sm text-gray-500">{dateFormat.format(analysis.createdAt)}</p>

      <section className="rounded-xl bg-white p-6 shadow-sm">
        <AnalysisResult
          score={analysis.score}
          summary={result.summary}
          strengths={result.strengths}
          missingKeywords={result.missingKeywords}
          improvements={result.improvements}
        />
      </section>

      <section className="rounded-xl bg-white p-6 shadow-sm">
        <CoverLetterPanel id={analysis.id} initialLetter={analysis.coverLetter} />
      </section>

      <details className="rounded-xl bg-white p-6 shadow-sm">
        <summary className="cursor-pointer font-semibold">Deskripsi lowongan</summary>
        <p className="mt-3 whitespace-pre-wrap text-sm text-gray-700">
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
    <main className="min-h-screen bg-gray-50 text-gray-900">
      <div className="mx-auto max-w-3xl px-4 py-10">
        <Link href="/history" className="text-sm text-blue-600 hover:underline">
          ← Kembali ke riwayat
        </Link>
        <h1 className="mb-4 mt-2 text-3xl font-bold">Detail analisis</h1>
        <Suspense fallback={<p className="text-gray-500">Memuat...</p>}>
          <Detail params={params} />
        </Suspense>
      </div>
    </main>
  );
}