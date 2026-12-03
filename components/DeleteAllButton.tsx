"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function DeleteAllButton() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleDelete() {
    if (
      !confirm(
        "Hapus SEMUA analisis dan surat lamaranmu, termasuk teks CV yang tersimpan? Tindakan ini tidak bisa dibatalkan."
      )
    )
      return;

    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/analysis", { method: "DELETE" });
      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.error ?? "Gagal menghapus data.");
      }
      router.refresh();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Gagal menghapus data.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mt-10 border-t border-line pt-6">
      <button
        onClick={handleDelete}
        disabled={loading}
        className="text-sm text-red-600 hover:underline disabled:opacity-60 dark:text-red-400"
      >
        {loading ? "Menghapus..." : "Hapus semua data saya"}
      </button>
      {error && (
        <p className="mt-2 text-sm text-red-600 dark:text-red-400">{error}</p>
      )}
    </div>
  );
}