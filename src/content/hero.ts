import type { HeroContent } from "@/types/content";
import { homepageVisuals } from "@/content/visuals";

export const heroContent: HeroContent = {
  eyebrow: "Company Profile",
  heading: "Construction, Engineering & Infrastructure",
  description:
    "Building with Experience. Delivering with Commitment. With experience since 2011, PT Prima Konstruksi undertakes building, facility, and infrastructure construction works through professional execution and trusted partnerships.",
  image: homepageVisuals.hero,
  primaryAction: {
    label: "Explore the profile",
    targetSectionId: "about",
  },
};
