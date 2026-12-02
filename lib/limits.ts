import { prisma } from "@/lib/db";

export const USER_DAILY_LIMIT = 5;
export const GLOBAL_DAILY_LIMIT = 100;

// Menghitung pemakaian dalam 24 jam terakhir
export async function getUsage(userId: string) {
  const since = new Date(Date.now() - 24 * 60 * 60 * 1000);

  const [userCount, globalCount] = await Promise.all([
    prisma.usageEvent.count({ where: { userId, createdAt: { gte: since } } }),
    prisma.usageEvent.count({ where: { createdAt: { gte: since } } }),
  ]);

  return {
    userRemaining: Math.max(0, USER_DAILY_LIMIT - userCount),
    globalRemaining: Math.max(0, GLOBAL_DAILY_LIMIT - globalCount),
  };
}