import { NextResponse } from "next/server";
import { extractText, getDocumentProxy } from "unpdf";
import { analyzeCv } from "@/lib/ai";
import { prisma } from "@/lib/db";
import { getSession } from "@/lib/session";
import { getUsage, USER_DAILY_LIMIT } from "@/lib/limits";

export async function POST(req: Request) {
  const session = await getSession();
  if (!session)
    return NextResponse.json(
      { error: "Silakan masuk terlebih dahulu." },
      { status: 401 }
    );

  // Cek batas pemakaian sebelum melakukan pekerjaan berat
  const usage = await getUsage(session.user.id);
  if (usage.globalRemaining <= 0)
    return NextResponse.json(
      { error: "Kuota harian aplikasi sudah habis. Coba lagi besok." },
      { status: 429 }
    );
  if (usage.userRemaining <= 0)
    return NextResponse.json(
      { error: `Batas ${USER_DAILY_LIMIT} analisis per hari tercapai. Coba lagi besok.` },
      { status: 429 }
    );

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
      data: {
        userId: session.user.id,
        cvText: text,
        jobText: job,
        score: result.score,
        result,
      },
    });

    // Catat pemakaian hanya kalau analisis berhasil
    await prisma.usageEvent.create({ data: { userId: session.user.id } });

    const remaining =
      Math.min(usage.userRemaining, usage.globalRemaining) - 1;

    return NextResponse.json({ id: saved.id, remaining, ...result });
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
    return NextResponse.json({ error: "Gagal menganalisis CV. Coba lagi." }, { status: 500 });
  }
}