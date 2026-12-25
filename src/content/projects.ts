import type { Project } from "@/types/content";
import { demoVisuals } from "@/content/visuals";

export const projects: Project[] = [
  {
    id: "fasilitas-publik-demo",
    title: "Pembangunan Gedung Fasilitas Publik",
    category: "Fasilitas publik",
    status: "Proyek Demo",
    location: "Lokasi Demo",
    description:
      "Contoh entri portofolio untuk presentasi. Bukan proyek aktual atau rekam jejak PT. Prima Konstruksi.",
    image: demoVisuals.projectPublicFacilities,
  },
  {
    id: "infrastruktur-demo",
    title: "Pengembangan Infrastruktur dan Fasilitas Pendukung",
    category: "Infrastruktur",
    status: "Proyek Demo",
    location: "Lokasi Demo",
    description:
      "Contoh entri portofolio untuk presentasi. Bukan proyek aktual atau rekam jejak PT. Prima Konstruksi.",
    image: demoVisuals.projectInfrastructure,
  },
  {
    id: "gedung-perkantoran-demo",
    title: "Pembangunan Gedung Perkantoran",
    category: "Gedung dan bangunan",
    status: "Proyek Demo",
    location: "Lokasi Demo",
    description:
      "Contoh entri portofolio untuk presentasi. Bukan proyek aktual atau rekam jejak PT. Prima Konstruksi.",
    image: demoVisuals.projectBuilding,
  },
];
