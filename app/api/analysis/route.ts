import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getSession } from "@/lib/session";

export async function DELETE() {
  const session = await getSession();
  if (!session)
    return NextResponse.json(
      { error: "Silakan masuk terlebih dahulu." },
      { status: 401 }
    );

  // Catatan pemakaian (UsageEvent) sengaja tidak dihapus agar batas harian
  // tidak bisa direset. Tabel itu tidak berisi isi CV.
  const { count } = await prisma.analysis.deleteMany({
    where: { userId: session.user.id },
  });

  return NextResponse.json({ ok: true, deleted: count });
}