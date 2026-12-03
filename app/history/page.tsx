import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { FileText, Plus } from "lucide-react";
import { prisma } from "@/lib/db";
import { getSession } from "@/lib/session";
import { scoreTone } from "@/lib/score";
import { btnPrimary, card } from "@/lib/ui";
import DeleteAllButton from "@/components/DeleteAllButton";

const dateFormat = new Intl.DateTimeFormat("id-ID", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Jakarta",
});

async function HistoryList() {
  const session = await getSession();
  if (!session) redirect("/login");

  const items = await prisma.analysis.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: "desc" },
    take: 50,
    select: { id: true, score: true, jobText: true, createdAt: true, coverLetter: true },
  });

  if (items.length === 0)
    return (
      <div className={`${card} py-12 text-center`}>
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-accent-soft text-accent-text">
          <FileText className="h-6 w-6" />
        </div>
        <p className="mt-4 text-muted">Belum ada riwayat analisis.</p>
        <Link href="/analyze" className={`${btnPrimary} mt-5`}>
          Analisis CV pertamamu
        </Link>
      </div>
    );

  return (
    <ul className="space-y-3">
      {items.map((item) => {
        const tone = scoreTone(item.score);
        return (
          <li key={item.id}>
            <Link
              href={`/history/${item.id}`}
              className="flex items-center gap-4 rounded-2xl border border-line bg-surface p-4 shadow-sm transition hover:shadow-md"
            >
              <div
                className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 text-lg font-bold ${tone.border} ${tone.text}`}
              >
                {item.score}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">
                  {item.jobText.slice(0, 90)}
                </p>
                <p className="mt-1 text-xs text-subtle">
                  {dateFormat.format(item.createdAt)}
                  {item.coverLetter ? " · Ada surat lamaran" : ""}
                </p>
              </div>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export default function HistoryPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <div className="mb-6 flex items-center justify-between gap-4">
        <h1 className="text-3xl font-bold tracking-tight">Riwayat analisis</h1>
        <Link href="/analyze" className={btnPrimary}>
          <Plus className="h-4 w-4" />
          Analisis baru
        </Link>
      </div>
      <Suspense fallback={<p className="text-subtle">Memuat...</p>}>
        <HistoryList />
      </Suspense>
      <DeleteAllButton />
    </main>
  );
}