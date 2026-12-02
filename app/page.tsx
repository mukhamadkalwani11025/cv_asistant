import Link from "next/link";
import AuthButton from "@/components/AuthButton";

const features = [
  { title: "Skor kecocokan", desc: "Lihat seberapa cocok CV-mu dengan lowongan yang dituju." },
  { title: "Saran perbaikan", desc: "Dapatkan kata kunci yang kurang dan saran per bagian CV." },
  { title: "Surat lamaran", desc: "Buat draft surat lamaran dari CV dan lowongan, lalu sesuaikan sendiri." },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">
      <header className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
        <span className="font-bold">Asisten CV</span>
        <AuthButton />
      </header>

      <section className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          CV-mu cocok dengan lowongan yang kamu incar?
        </h1>
        <p className="mt-5 text-lg text-gray-600">
          Upload CV, tempel deskripsi lowongan, dan AI akan menilai kecocokannya
          serta memberi saran perbaikan dalam hitungan detik.
        </p>
        <Link
          href="/analyze"
          className="mt-8 inline-block rounded-lg bg-blue-600 px-6 py-3 font-medium text-white hover:bg-blue-700"
        >
          Coba sekarang
        </Link>
      </section>

      <section className="mx-auto grid max-w-5xl gap-4 px-4 pb-20 sm:grid-cols-3">
        {features.map((f) => (
          <div key={f.title} className="rounded-xl bg-white p-6 shadow-sm">
            <h2 className="font-semibold">{f.title}</h2>
            <p className="mt-2 text-sm text-gray-600">{f.desc}</p>
          </div>
        ))}
      </section>
    </main>
  );
}