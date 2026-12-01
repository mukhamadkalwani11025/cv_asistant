import { NextResponse } from "next/server";
import { extractText, getDocumentProxy } from "unpdf";
import { analyzeCv } from "@/lib/ai";
import { prisma } from "@/lib/db";

export async function POST(req: Request) {
  const form = await req.formData();
  const file = form.get("cv") as File | null;
  const job = String(form.get("job") ?? "").trim();

  if (!file || file.type !== "application/pdf")
    return NextResponse.json({ error: "Upload CV dalam format PDF." }, { status: 400 });
  if (file.size > 2 * 1024 * 1024)
    return NextResponse.json({ error: "Ukuran file maksimal 2 MB." }, { status: 400 });
  if (job.length < 50)
    return NextResponse.json({ error: "Deskripsi lowongan terlalu pendek." }, { status: 400 });

  try {
    const pdf = await getDocumentProxy(new Uint8Array(await file.arrayBuffer()));
    const { text } = await extractText(pdf, { mergePages: true });
    if (text.trim().length < 100)
      return NextResponse.json(
        { error: "Teks CV tidak terbaca (mungkin PDF hasil scan)." },
        { status: 422 }
      );

    const result = await analyzeCv(text.slice(0, 12000), job.slice(0, 6000));
    const saved = await prisma.analysis.create({
      data: { cvText: text, jobText: job, score: result.score, result },
    });
    return NextResponse.json({ id: saved.id, ...result });
  } catch (e) {
    console.error(e);
    if ((e as { status?: number }).status === 429)
      return NextResponse.json(
        { error: "Kuota gratis sedang habis. Coba lagi beberapa saat." },
        { status: 429 }
      );
    if ((e as { status?: number }).status === 503)
    return NextResponse.json(
      { error: "Server AI sedang sibuk. Coba lagi sebentar lagi." },
      { status: 503 }
    );
    return NextResponse.json({ error: "Gagal menganalisis CV. Coba lagi." }, { status: 500 });
  }
}