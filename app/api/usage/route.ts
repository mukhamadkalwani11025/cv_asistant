import { NextResponse } from "next/server";
import { getSession } from "@/lib/session";
import { getUsage, USER_DAILY_LIMIT } from "@/lib/limits";

export async function GET() {
  const session = await getSession();
  if (!session)
    return NextResponse.json({ error: "Silakan masuk terlebih dahulu." }, { status: 401 });

  const usage = await getUsage(session.user.id);
  return NextResponse.json({
    remaining: Math.min(usage.userRemaining, usage.globalRemaining),
    limit: USER_DAILY_LIMIT,
  });
}