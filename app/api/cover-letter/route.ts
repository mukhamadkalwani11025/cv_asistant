import { NextResponse } from "next/server";
import { generateCoverLetter } from "@/lib/ai";
import { prisma } from "@/lib/db";

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const id = body?.id;

  if (typeof id !== "string" || !id)
    return NextResponse.json({ error: "ID analisis tidak valid." }, { status: 400 });

  const analysis = await prisma.analysis.findUnique({ where: { id } });
  if (!analysis)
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
    if ((e as { status?: number }).status === 429)
      return NextResponse.json(
        { error: "Kuota gratis sedang habis. Coba lagi beberapa saat." },
        { status: 429 }
      );
    return NextResponse.json({ error: "Gagal membuat surat lamaran. Coba lagi." }, { status: 500 });
  }
}