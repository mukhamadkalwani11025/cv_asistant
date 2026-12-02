"use client";

import Link from "next/link";
import { signOut, useSession } from "@/lib/auth-client";

export default function AuthButton() {
  const { data: session, isPending } = useSession();

  if (isPending) return <div className="h-9 w-20" />;

  if (!session)
    return (
      <Link href="/login" className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
        Masuk
      </Link>
    );

  return (
    <div className="flex items-center gap-3 text-sm">
      <Link href="/history" className="text-blue-600 hover:underline">
        Riwayat
      </Link>
      <span className="hidden text-gray-600 sm:inline">{session.user.name}</span>
      <button onClick={() => signOut()} className="rounded-lg border border-gray-300 px-3 py-2 hover:bg-gray-100">
        Keluar
      </button>
    </div>
  );
}