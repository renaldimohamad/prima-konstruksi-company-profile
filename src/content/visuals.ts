import type { ImageAsset } from "@/types/content";

const stockCaption = "Illustrative image, not company documentation.";

export const homepageVisuals = {
  hero: {
    src: "/images/hero/hero_img.jpg",
    alt: "Construction area with building structures and steel reinforcement; illustrative image.",
    width: 2200,
    height: 1300,
    sizes: "100vw",
    caption: stockCaption,
  },
  about: {
    src: "/images/about/construction-worker.jpg",
    alt: "Construction worker near a building frame; illustrative image.",
    width: 1600,
    height: 1067,
    sizes: "(min-width: 1024px) 48vw, 100vw",
    caption: stockCaption,
  },
  facility: {
    src: "/images/about/industrial-warehouse.jpg",
    alt: "Industrial warehouse with a steel structure; illustrative image.",
    width: 2200,
    height: 2980,
    sizes: "(min-width: 1024px) 24vw, 44vw",
    caption: stockCaption,
  },
  services: {
    src: "/images/services/industrial-interior.jpg",
    alt: "Beam and roof details inside an industrial building; illustrative image.",
    width: 1600,
    height: 1064,
    sizes: "(min-width: 1024px) 48vw, 100vw",
    caption: stockCaption,
  },
  commitment: {
    src: "/images/hse/site-safety-team.jpg",
    alt: "Workers wearing hard hats and safety vests at a construction site; illustrative image.",
    width: 1600,
    height: 1067,
    sizes: "(min-width: 1024px) 42vw, 100vw",
    caption: stockCaption,
  },
} satisfies Record<string, ImageAsset>;
