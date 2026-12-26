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

    AOS.init();

    initialized.current = true;
    document.documentElement.classList.add("aos-ready");
  }, [pathname]);

  return children;
}


