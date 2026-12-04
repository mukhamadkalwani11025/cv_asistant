import Link from "next/link";

export const metadata = { title: "Kebijakan Privasi | Asisten CV" };

const CONTACT_EMAIL = "ganti-dengan-emailmu@contoh.com";

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-bold tracking-tight">Kebijakan Privasi</h1>
      <p className="mt-2 text-sm text-subtle">Terakhir diperbarui: 4 Desember 2026</p>

      <div className="mt-8 space-y-8 text-sm leading-relaxed text-muted">
        <section>
          <h2 className="mb-2 text-lg font-semibold text-foreground">Tentang layanan ini</h2>
          <p>
            Asisten CV adalah proyek portofolio yang membantu menganalisis
            kecocokan CV dengan lowongan kerja dan membuat draft surat lamaran
            dengan bantuan AI.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-lg font-semibold text-foreground">Data yang kami kumpulkan</h2>
          <ul className="list-disc space-y-1 pl-5">
            <li>
              Dari akun Google saat masuk: nama, alamat email, dan foto profil.
              Kami tidak mengakses data Google lainnya.
            </li>
            <li>
              Teks dari CV (PDF) yang kamu unggah dan deskripsi lowongan yang
              kamu tempel.
            </li>
            <li>Hasil analisis dan surat lamaran yang dibuat untukmu.</li>
            <li>
              Catatan penggunaan berupa ID akun dan waktu analisis, hanya untuk
              menerapkan batas pemakaian harian. Catatan ini tidak berisi isi CV.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="mb-2 text-lg font-semibold text-foreground">Cara data digunakan</h2>
          <p>
            Data dipakai hanya untuk menjalankan fitur aplikasi: membuat akun,
            menganalisis CV, membuat surat lamaran, dan menampilkan riwayatmu.
            Kami tidak menjual data dan tidak memakainya untuk iklan.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-lg font-semibold text-foreground">Pihak ketiga yang memproses data</h2>
          <ul className="list-disc space-y-1 pl-5">
            <li>
              <strong>Google Gemini API:</strong> teks CV dan lowongan dikirim ke
              layanan ini untuk dianalisis. Jangan unggah CV yang memuat data
              sensitif.
            </li>
            <li>
              <strong>Google (login):</strong> untuk proses masuk dengan akun Google.
            </li>
            <li>
              <strong>Vercel:</strong> penyedia hosting aplikasi.
            </li>
            <li>
              <strong>Penyedia basis data:</strong> tempat hasil analisis dan
              akunmu disimpan.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="mb-2 text-lg font-semibold text-foreground">Penyimpanan dan penghapusan</h2>
          <p>
            Kamu bisa menghapus setiap analisis, atau semua data analisismu
            sekaligus, kapan saja lewat halaman{" "}
            <Link href="/history" className="text-accent-text hover:underline">
              Riwayat
            </Link>
            . Untuk menghapus akun, hubungi kami lewat email di bawah.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-lg font-semibold text-foreground">Cookie dan penyimpanan lokal</h2>
          <p>
            Aplikasi memakai cookie sesi agar kamu tetap masuk, dan penyimpanan
            lokal peramban untuk mengingat pilihan mode terang atau gelap.
          </p>
        </section>

        <section>
          <h2 className="mb-2 text-lg font-semibold text-foreground">Kontak</h2>
          <p>
            Pertanyaan tentang privasi atau permintaan penghapusan data:{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-accent-text hover:underline">
              {CONTACT_EMAIL}
            </a>
          </p>
        </section>
      </div>
    </main>
  );
}