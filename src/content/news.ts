import type { NewsItem } from "@/types/content";
import { demoVisuals } from "@/content/visuals";

export const newsItems: NewsItem[] = [
  {
    id: "infrastruktur-publik-demo",
    slug: "konstruksi-infrastruktur-publik",
    title: "Peran Konstruksi dalam Pembangunan Infrastruktur Publik",
    publishedAt: "Tanggal simulasi",
    summary:
      "Artikel demo mengenai bagaimana perencanaan ruang, akses, dan fungsi dapat dibahas dalam pembangunan fasilitas publik.",
    article: [
      "Materi ini merupakan artikel simulasi untuk demonstrasi website, bukan berita atau pernyataan resmi perusahaan.",
      "Dalam tahap perencanaan, kebutuhan pengguna, fungsi fasilitas, akses, dan kondisi lokasi dapat menjadi bahan pembahasan sebelum ruang lingkup pekerjaan ditetapkan.",
      "Uraian dan contoh pada halaman ini perlu ditinjau serta disesuaikan sebelum digunakan sebagai informasi perusahaan.",
    ],
    image: demoVisuals.newsEngineering,
    demoLabel: "Artikel demo",
  },
  {
    id: "keselamatan-konstruksi-demo",
    slug: "standar-keselamatan-konstruksi",
    title: "Pentingnya Standar Keselamatan dalam Pekerjaan Konstruksi",
    publishedAt: "Tanggal simulasi",
    summary:
      "Artikel demo tentang contoh topik identifikasi bahaya, komunikasi lapangan, dan kesiapan kerja aman.",
    article: [
      "Materi ini merupakan artikel simulasi dan tidak menjelaskan kebijakan K3L resmi PT. Prima Konstruksi.",
      "Contoh bahasan keselamatan dapat mencakup identifikasi bahaya, pemeriksaan alat pelindung diri, komunikasi antarpekerja, dan peninjauan kondisi area kerja.",
      "Prosedur dan tanggung jawab aktual harus mengacu pada kebijakan perusahaan serta peraturan yang berlaku.",
    ],
    image: demoVisuals.newsSafety,
    demoLabel: "Artikel demo",
  },
  {
    id: "fasilitas-publik-demo",
    slug: "pengembangan-fasilitas-publik",
    title: "Pengembangan Fasilitas Publik untuk Mendukung Kebutuhan Masyarakat",
    publishedAt: "Tanggal simulasi",
    summary:
      "Artikel demo yang membahas contoh pertimbangan fungsi, aksesibilitas, dan pemeliharaan fasilitas.",
    article: [
      "Materi ini merupakan artikel simulasi untuk kebutuhan presentasi, bukan pengumuman perusahaan.",
      "Fasilitas publik dapat direncanakan dengan mempertimbangkan kelompok pengguna, alur akses, kebutuhan operasional, dan kemudahan pemeliharaan.",
      "Setiap rincian proyek, lokasi, maupun pihak yang terlibat harus diisi dari informasi yang telah diverifikasi.",
    ],
    image: demoVisuals.newsPublicFacilities,
    demoLabel: "Artikel demo",
  },
];
