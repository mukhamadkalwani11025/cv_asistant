import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { getSession } from "@/lib/session";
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
      <div className="rounded-xl bg-white p-8 text-center shadow-sm">
        <p className="text-gray-600">Belum ada riwayat analisis.</p>
        <Link
          href="/analyze"
          className="mt-4 inline-block rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          Analisis CV pertamamu
        </Link>
      </div>
    );

  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item.id}>
          <Link
            href={`/history/${item.id}`}
            className="flex items-center gap-4 rounded-xl bg-white p-4 shadow-sm hover:bg-gray-50"
          >
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-blue-500 text-lg font-bold text-blue-600">
              {item.score}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">
                {item.jobText.slice(0, 90)}
              </p>
              <p className="mt-1 text-xs text-gray-500">
                {dateFormat.format(item.createdAt)}
                {item.coverLetter ? " · Ada surat lamaran" : ""}
              </p>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function HistoryPage() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">
      <div className="mx-auto max-w-3xl px-4 py-10">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-3xl font-bold">Riwayat analisis</h1>
          <Link href="/analyze" className="text-sm text-blue-600 hover:underline">
            + Analisis baru
          </Link>
        </div>
        <Suspense fallback={<p className="text-gray-500">Memuat...</p>}>
          <HistoryList />
        </Suspense>
        <DeleteAllButton />
      </div>
    </main>
  );
}