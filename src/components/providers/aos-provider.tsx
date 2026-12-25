"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import AOS from "aos";

export function AosProvider({ children }: Readonly<{ children: ReactNode }>) {
  const initialized = useRef(false);
  const pathname = usePathname();

  useEffect(() => {
    if (initialized.current) {
      AOS.refreshHard();
      return;
    }

    AOS.init({
      duration: 600,
      easing: "ease-out-cubic",
      once: true,
      mirror: false,
      offset: 80,
      disable: () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    });

    initialized.current = true;
    document.documentElement.classList.add("aos-ready");
  }, [pathname]);

  return children;
}
