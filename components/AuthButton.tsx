"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { signOut, useSession } from "@/lib/auth-client";

export default function AuthButton() {
  const router = useRouter();
  const { data: session, isPending } = useSession();

  if (isPending) return <div className="h-9 w-24" aria-hidden="true" />;

  if (!session)
    return (
      <Link
        href="/login"
        className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
      >
        Masuk
      </Link>
    );

  const initial = (session.user.name?.trim()[0] ?? "?").toUpperCase();

  return (
    <div className="flex items-center gap-2 text-sm sm:gap-3">
      <Link
        href="/history"
        className="font-medium text-muted hover:text-foreground"
      >
        Riwayat
      </Link>
      <span
        title={session.user.name}
        className="flex h-8 w-8 items-center justify-center rounded-full bg-accent-strong text-xs font-bold text-accent-text"
      >
        {initial}
      </span>
      <button
        onClick={() =>
          signOut({
            fetchOptions: {
              onSuccess: () => {
                router.push("/");
                router.refresh();
              },
            },
          })
        }
        className="rounded-lg border border-line px-3 py-1.5 font-medium text-foreground transition hover:bg-surface-muted"
      >
        Keluar
      </button>
    </div>
  );
}