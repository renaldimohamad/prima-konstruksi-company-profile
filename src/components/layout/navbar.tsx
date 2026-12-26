"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Container } from "@/components/ui/container";
import type { NavigationItem } from "@/types/content";

interface NavbarProps {
  companyName: string;
  items: readonly NavigationItem[];
}

export function Navbar({ companyName, items }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-brand-dark/10 bg-brand-white">
      <Container className="flex min-h-16 items-center justify-between gap-4">
        <Link
          className="flex min-w-0 shrink-0 items-center gap-0 text-brand-dark"
          href="/#home">
          <Image
            alt=""
            className="h-9 w-12 object-contain"
            height={36}
            priority
            src="/brand/logo/logo.jpeg.png"
            width={60}
          />
          <span className="truncate uppercase text-[14px] font-bold ">
            {companyName}
          </span>
        </Link>

        <nav
          className="hidden items-center gap-3 xl:flex 2xl:gap-4"
          aria-label="Main navigation">
          {items.map((item) => (
            <Link
              className="text-xs py-5 font-bold uppercase tracking-[0.04em] text-brand-dark/75 transition-colors hover:text-brand-orange"
              href={item.href}
              key={item.id}>
              {item.label}
            </Link>
          ))}
        </nav>

        {items.length > 1 ? (
          <button
            className="inline-flex min-h-11 min-w-11 items-center justify-center border border-brand-dark/15 text-brand-dark transition-colors hover:bg-brand-dark/5 xl:hidden"
            type="button"
            aria-label={isOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsOpen((open) => !open)}>
            {isOpen ? (
              <X aria-hidden="true" size={22} />
            ) : (
              <Menu aria-hidden="true" size={22} />
            )}
          </button>
        ) : null}
      </Container>

      {items.length > 1 ? (
        <nav
          id="mobile-navigation"
          className={
            isOpen
              ? "border-t border-brand-dark/10 bg-brand-white xl:hidden"
              : "hidden"
          }
          aria-label="Mobile navigation">
          <Container className="flex flex-col py-2">
            {items.map((item) => (
              <Link
                className="type-ui rounded-[var(--radius-control)] px-3 py-3 font-semibold text-brand-dark hover:bg-brand-dark/5"
                href={item.href}
                key={item.id}
                onClick={() => setIsOpen(false)}>
                {item.label}
              </Link>
            ))}
          </Container>
        </nav>
      ) : null}
    </header>
  );
}

