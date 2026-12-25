import type { HeroContent } from "@/types/content";
import { homepageVisuals } from "@/content/visuals";

export const heroContent: HeroContent = {
  eyebrow: "Profil Perusahaan · Materi Demo",
  heading: "Construction\nEngineering,\n& Infrastructure",
  description:
    "Materi demonstrasi untuk memperkenalkan bidang konstruksi dan infrastruktur PT. Prima Konstruksi.",
  image: homepageVisuals.hero,
  primaryAction: {
    label: "Explore the profile",
    targetSectionId: "about",
  },
};
