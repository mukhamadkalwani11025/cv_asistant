import type { CvAnalysis } from "@/lib/ai";

export const demoCvSummary = [
  "Budi Santoso, fresh graduate S1 Teknik Informatika",
  "Keahlian: HTML, CSS, JavaScript, PHP, Laravel, MySQL, Git",
  "Proyek: Sistem Inventaris Toko (Laravel + MySQL)",
  "Proyek: Aplikasi Catatan Keuangan (JavaScript + Chart.js)",
  "Organisasi: Anggota Divisi Humas Himpunan Mahasiswa Informatika",
];

export const demoJob = `PT Contoh Digital membuka lowongan Junior Web Developer.

Kualifikasi:
- Lulusan S1 Teknik Informatika, Sistem Informasi, atau sejenisnya
- Menguasai HTML, CSS, dan JavaScript
- Berpengalaman dengan React atau Next.js
- Memahami REST API dan database MySQL atau PostgreSQL
- Terbiasa menggunakan Git
- Mampu bekerja dalam tim dan berkomunikasi dengan baik

Nilai tambah: pengalaman TypeScript dan deployment aplikasi.`;

export const demoAnalysis: CvAnalysis = {
  score: 74,
  summary:
    "CV cukup cocok dengan lowongan. Fondasi web sudah kuat (HTML, CSS, JavaScript, Git, MySQL), tetapi belum ada bukti pengalaman dengan React atau Next.js yang diminta sebagai kualifikasi utama.",
  strengths: [
    "Menguasai dasar web: HTML, CSS, JavaScript, serta database MySQL.",
    "Memiliki dua proyek nyata yang menunjukkan kemampuan membangun aplikasi dari awal.",
    "Terbiasa memakai Git dan punya pengalaman organisasi yang mendukung kerja tim.",
  ],
  missingKeywords: ["React", "Next.js", "TypeScript", "REST API", "Deployment"],
  improvements: [
    {
      section: "Keahlian",
      suggestion:
        "Tambahkan React atau Next.js jika sudah pernah mempelajarinya, dan kelompokkan keahlian menjadi Frontend, Backend, dan Tools agar mudah dipindai.",
    },
    {
      section: "Pengalaman Proyek",
      suggestion:
        "Jelaskan setiap proyek dengan format masalah, solusi, dan hasil. Sebutkan juga jika ada REST API atau proses deployment di dalamnya.",
    },
    {
      section: "Ringkasan Diri",
      suggestion:
        "Tulis ringkasan 2-3 kalimat yang secara spesifik menyasar posisi Junior Web Developer dan menyebut teknologi utama yang dikuasai.",
    },
  ],
};

export const demoCoverLetter = `Yth. Tim Rekrutmen PT Contoh Digital,

Perkenalkan, saya Budi Santoso, lulusan S1 Teknik Informatika yang tertarik melamar posisi Junior Web Developer di PT Contoh Digital. Selama kuliah saya membangun beberapa aplikasi web, di antaranya Sistem Inventaris Toko menggunakan Laravel dan MySQL, serta Aplikasi Catatan Keuangan menggunakan JavaScript dan Chart.js.

Saya terbiasa menggunakan Git dalam pengembangan dan memiliki dasar yang kuat pada HTML, CSS, dan JavaScript. Pengalaman sebagai anggota Divisi Humas di himpunan mahasiswa melatih saya berkomunikasi dan bekerja dalam tim. Saat ini saya sedang memperdalam React dan Next.js agar sejalan dengan kebutuhan posisi ini.

Saya antusias untuk belajar dan berkontribusi di tim Anda. Besar harapan saya untuk dapat berdiskusi lebih lanjut pada kesempatan wawancara. Terima kasih atas waktu dan pertimbangan Bapak/Ibu.

Hormat saya,
Budi Santoso`;