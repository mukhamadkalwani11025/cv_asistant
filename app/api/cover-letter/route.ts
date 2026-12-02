import { NextResponse } from "next/server";
import { generateCoverLetter } from "@/lib/ai";
import { prisma } from "@/lib/db";
import { getSession } from "@/lib/session";

export async function POST(req: Request) {
  const session = await getSession();
  if (!session)
    return NextResponse.json(
      { error: "Silakan masuk terlebih dahulu." },
      { status: 401 }
    );

  const body = await req.json().catch(() => null);
  const id = body?.id;

  if (typeof id !== "string" || !id)
    return NextResponse.json({ error: "ID analisis tidak valid." }, { status: 400 });

  const analysis = await prisma.analysis.findUnique({ where: { id } });

  // Hanya pemilik analisis yang boleh mengakses. Balasan 404 sengaja sama
  // untuk "tidak ada" dan "bukan milikmu" agar id orang lain tidak bisa ditebak.
  if (!analysis || analysis.userId !== session.user.id)
    return NextResponse.json({ error: "Data analisis tidak ditemukan." }, { status: 404 });

  // Kalau surat sudah pernah dibuat, pakai yang tersimpan (hemat kuota)
  if (analysis.coverLetter)
    return NextResponse.json({ coverLetter: analysis.coverLetter });

  try {
    const coverLetter = await generateCoverLetter(analysis.cvText, analysis.jobText);
    await prisma.analysis.update({ where: { id }, data: { coverLetter } });
    return NextResponse.json({ coverLetter });
  } catch (e) {
    console.error(e);
    const status = (e as { status?: number }).status;
    if (status === 429)
      return NextResponse.json(
        { error: "Kuota gratis sedang habis. Coba lagi beberapa saat." },
        { status: 429 }
      );
    if (status === 503)
      return NextResponse.json(
        { error: "Server AI sedang sibuk. Coba lagi sebentar lagi." },
        { status: 503 }
      );
    return NextResponse.json(
      { error: "Gagal membuat surat lamaran. Coba lagi." },
      { status: 500 }
    );
  }
}