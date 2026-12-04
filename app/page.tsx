import Link from "next/link";
import {
  ArrowRight,
  FileText,
  Lightbulb,
  Mail,
  ShieldCheck,
  Sparkles,
  Target,
  Upload,
} from "lucide-react";
import { btnPrimaryLg, btnSecondaryLg } from "@/lib/ui";

const steps = [
  {
    icon: Upload,
    title: "Upload CV",
    desc: "Unggah CV dalam format PDF dan tempel deskripsi lowongan yang kamu incar.",
  },
  {
    icon: Sparkles,
    title: "Dianalisis AI",
    desc: "AI membandingkan CV dengan lowongan, lalu memberi skor, kata kunci yang kurang, dan saran.",
  },
  {
    icon: FileText,
    title: "Perbaiki dan lamar",
    desc: "Perbaiki CV, buat draft surat lamaran, dan simpan hasilnya di riwayat.",
  },
];

const features = [
  {
    icon: Target,
    title: "Skor kecocokan",
    desc: "Lihat seberapa cocok CV-mu dengan lowongan, lengkap dengan ringkasan kekuatannya.",
  },
  {
    icon: Lightbulb,
    title: "Saran perbaikan",
    desc: "Dapatkan kata kunci yang belum ada dan saran konkret untuk tiap bagian CV.",
  },
  {
    icon: Mail,
    title: "Surat lamaran",
    desc: "Buat draft surat lamaran dari CV dan lowongan, lalu sesuaikan sendiri sebelum dikirim.",
  },
  {
    icon: ShieldCheck,
    title: "Data bisa dihapus",
    desc: "Hapus analisis satu per satu atau semuanya kapan saja dari halaman Riwayat.",
  },
];

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="bg-linear-to-b from-accent-soft via-background to-background">
        <div className="mx-auto max-w-3xl px-4 pb-20 pt-16 text-center sm:pt-24">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-surface px-3 py-1 text-xs font-medium text-accent-text dark:border-indigo-800">
            <Sparkles className="h-3.5 w-3.5" />
            Dibantu AI · Gratis dicoba
          </span>
          <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-6xl">
            CV-mu cocok dengan{" "}
            <span className="text-accent-text">lowongan</span> yang kamu incar?
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-muted">
            Upload CV, tempel deskripsi lowongan, dan AI akan menilai
            kecocokannya serta memberi saran perbaikan dalam hitungan detik.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/analyze" className={btnPrimaryLg}>
              Coba sekarang
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/demo" className={btnSecondaryLg}>
              Lihat contoh hasil
            </Link>
          </div>
          <p className="mt-4 text-xs text-subtle">
            Masuk dengan Google · Data bisa dihapus kapan saja
          </p>
        </div>
      </section>

      {/* Cara kerja */}
      <section className="mx-auto max-w-5xl px-4 py-16">
        <h2 className="text-center text-2xl font-bold tracking-tight sm:text-3xl">
          Cara kerjanya
        </h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {steps.map((s, i) => (
            <div key={s.title} className="text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-accent-strong text-accent-text">
                <s.icon className="h-6 w-6" />
              </div>
              <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-accent-text">
                Langkah {i + 1}
              </p>
              <h3 className="mt-1 text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Fitur */}
      <section className="mx-auto max-w-5xl px-4 pb-16">
        <h2 className="text-center text-2xl font-bold tracking-tight sm:text-3xl">
          Yang kamu dapatkan
        </h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {features.map((f) => (
            <div
              key={f.title}
              className="rounded-2xl border border-line bg-surface p-6 shadow-sm transition hover:shadow-md"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-accent-text">
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-semibold">{f.title}</h3>
              <p className="mt-1 text-sm text-muted">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA akhir */}
      <section className="mx-auto max-w-5xl px-4 pb-16">
        <div className="rounded-3xl bg-indigo-600 px-6 py-12 text-center text-white dark:bg-indigo-700">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Siap memperkuat CV-mu?
          </h2>
          <p className="mx-auto mt-3 max-w-md text-indigo-100">
            Coba analisis pertamamu sekarang, atau lihat dulu contoh hasilnya.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/analyze"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-7 py-3.5 font-semibold text-indigo-700 shadow-sm transition hover:bg-indigo-50"
            >
              Mulai analisis
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/demo"
              className="inline-flex items-center justify-center rounded-xl border border-indigo-300 px-7 py-3.5 font-semibold text-white transition hover:bg-indigo-500"
            >
              Lihat contoh
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-line bg-surface">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-3 px-4 py-6 text-sm text-subtle sm:flex-row">
          <p>© Asisten CV</p>
          <nav className="flex gap-4">
            <Link href="/privacy" className="hover:text-foreground">
              Kebijakan Privasi
            </Link>
            <Link href="/terms" className="hover:text-foreground">
              Syarat Layanan
            </Link>
          </nav>
          <p>
            Dibuat oleh{" "}
            <a
              href="https://github.com/mukhamadkalwani11025"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-accent-text hover:underline"
            >
              Mukhamad Kalwani
            </a>
          </p>
        </div>
      </footer>
    </main>
  );
}