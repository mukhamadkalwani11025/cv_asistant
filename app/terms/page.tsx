export const metadata = { title: "Syarat Layanan | Asisten CV" };

export default function TermsPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-bold tracking-tight">Syarat Layanan</h1>
      <p className="mt-2 text-sm text-subtle">Terakhir diperbarui: 4 Desember 2026</p>

      <ul className="mt-8 list-disc space-y-3 pl-5 text-sm leading-relaxed text-muted">
        <li>
          Asisten CV adalah proyek portofolio yang disediakan apa adanya, tanpa
          jaminan ketersediaan maupun ketepatan hasil.
        </li>
        <li>
          Hasil analisis dan surat lamaran dibuat oleh AI dan bisa saja keliru.
          Kamu bertanggung jawab memeriksa dan menyesuaikannya sebelum dipakai.
        </li>
        <li>
          Unggah hanya CV milikmu sendiri, dan hindari data sensitif seperti
          nomor identitas atau data keuangan.
        </li>
        <li>
          Ada batas pemakaian per akun per hari untuk menjaga kuota layanan. Batas
          ini dapat berubah sewaktu-waktu.
        </li>
        <li>
          Layanan dapat diubah atau dihentikan kapan saja tanpa pemberitahuan.
        </li>
        <li>
          Penggunaan data dijelaskan di halaman Kebijakan Privasi.
        </li>
      </ul>
    </main>
  );
}