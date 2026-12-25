import type { Service } from "@/types/content";
import { demoVisuals } from "@/content/visuals";

export const services: Service[] = [
  {
    id: "fasilitas-publik",
    title: "Pembangunan Fasilitas Publik",
    description:
      "Mendukung pembangunan berbagai fasilitas yang menunjang kebutuhan masyarakat, pelayanan publik, dan kegiatan operasional.",
    scope: [
      "Pembangunan fasilitas pelayanan masyarakat.",
      "Pembangunan fasilitas operasional.",
      "Pembangunan sarana pendukung kegiatan publik.",
      "Pekerjaan konstruksi dan pengembangan fasilitas umum.",
    ],
    activities: [
      "Pekerjaan persiapan dan pengukuran area.",
      "Pekerjaan struktur dan arsitektural sesuai rancangan.",
      "Penataan area pendukung dan akses fasilitas.",
    ],
    benefits: [
      "Ruang publik yang direncanakan mengikuti kebutuhan fungsi dan penggunanya.",
      "Ruang lingkup pekerjaan yang dapat dibahas dan diselaraskan sejak awal.",
    ],
    image: demoVisuals.publicFacilities,
    demoLabel: "Materi demo",
  },
  {
    id: "infrastruktur-fasilitas",
    visualVariant: "featured",
    title: "Infrastruktur & Fasilitas",
    description:
      "Mencakup pembangunan infrastruktur, fasilitas publik, fasilitas pendukung, serta bangunan pelabuhan perikanan.",
    scope: [
      "Pembangunan infrastruktur pendukung.",
      "Pembangunan fasilitas publik dan fasilitas operasional.",
      "Pembangunan dan pengembangan fasilitas pelabuhan perikanan.",
      "Pekerjaan sipil dan struktur.",
    ],
    activities: [
      "Pekerjaan tanah dan persiapan area.",
      "Pekerjaan beton, drainase, dan struktur pendukung.",
      "Koordinasi tahapan pekerjaan dengan kebutuhan fasilitas.",
    ],
    benefits: [
      "Infrastruktur pendukung yang dirancang untuk kebutuhan lokasi dan fungsi.",
      "Keterkaitan pekerjaan sipil dan fasilitas dapat ditinjau dalam satu rencana.",
    ],
    image: demoVisuals.infrastructure,
    demoLabel: "Materi demo",
  },
  {
    id: "gedung-bangunan",
    title: "Konstruksi Gedung & Bangunan",
    description:
      "Meliputi pembangunan gedung pendidikan, pemerintahan, perkantoran, rumah susun, hunian, serta berbagai bangunan pendukung lainnya.",
    scope: [
      "Pembangunan gedung pendidikan dan pemerintahan.",
      "Pembangunan gedung perkantoran.",
      "Pembangunan rumah susun dan hunian.",
      "Pembangunan bangunan pendukung lainnya.",
    ],
    activities: [
      "Pekerjaan pondasi dan struktur bangunan.",
      "Pekerjaan arsitektural dan penyelesaian ruang.",
      "Pekerjaan utilitas bangunan sesuai rancangan yang disepakati.",
    ],
    benefits: [
      "Ruang yang disiapkan sesuai fungsi bangunan dan kebutuhan pengguna.",
      "Tahapan konstruksi yang dapat diselaraskan dengan dokumen perencanaan.",
    ],
    image: demoVisuals.buildings,
    demoLabel: "Materi demo",
  },
];

