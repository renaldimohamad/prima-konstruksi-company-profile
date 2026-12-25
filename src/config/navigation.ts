import type { NavigationItem } from "@/types/content";

export const navigationItems: readonly NavigationItem[] = [
  { id: "home", label: "Beranda", href: "/#home" },
  { id: "about", label: "Tentang", href: "/#about" },
  { id: "services", label: "Layanan", href: "/#services" },
  { id: "why-choose-us", label: "Mengapa Kami", href: "/#why-choose-us" },
  { id: "projects", label: "Proyek", href: "/#projects" },
  { id: "commitment", label: "K3L", href: "/#commitment" },
  { id: "clients", label: "Klien", href: "/#clients" },
  { id: "certifications", label: "Sertifikasi", href: "/#certifications" },
  { id: "news", label: "Berita", href: "/#news" },
  { id: "contact", label: "Kontak", href: "/#contact" },
];

export function getVisibleNavigation(
  renderedSectionIds: ReadonlySet<string>,
): NavigationItem[] {
  return navigationItems.filter((item) => renderedSectionIds.has(item.id));
}
