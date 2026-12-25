import type { NavigationItem } from "@/types/content";

export const navigationItems: readonly NavigationItem[] = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "#about" },
  { id: "facilities", label: "Facilities", href: "#facilities" },
  { id: "services", label: "Services", href: "#services" },
  { id: "why-choose-us", label: "Why Us", href: "#why-choose-us" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "commitment", label: "HSE", href: "#commitment" },
  { id: "clients", label: "Clients", href: "#clients" },
  { id: "certifications", label: "Certifications", href: "#certifications" },
  { id: "news", label: "News", href: "#news" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export function getVisibleNavigation(
  renderedSectionIds: ReadonlySet<string>,
): NavigationItem[] {
  return navigationItems.filter((item) => renderedSectionIds.has(item.id));
}
