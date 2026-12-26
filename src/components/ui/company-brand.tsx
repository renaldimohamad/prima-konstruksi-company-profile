import Image from "next/image";
import Link from "next/link";
import { getCompanyNameParts } from "@/lib/company-name";

interface CompanyBrandProps {
  companyName: string;
  href: string;
  variant?: "navbar" | "footer";
}

export function CompanyBrand({
  companyName,
  href,
  variant = "navbar",
}: CompanyBrandProps) {
  const { prefix, primary, secondary } = getCompanyNameParts(companyName);
  const isFooter = variant === "footer";

  return (
    <Link
      aria-label={companyName}
      className={
        "inline-flex shrink-0 items-center gap-2 whitespace-nowrap " +
        (isFooter ? "text-brand-white" : "text-brand-dark")
      }
      href={href}
    >
      <Image
        alt=""
        className={
          isFooter
            ? "h-10 w-14 shrink-0 object-contain"
            : "h-9 w-12 shrink-0 object-contain"
        }
        height={isFooter ? 40 : 36}
        priority={!isFooter}
        src="/brand/logo/logo.jpeg.png"
        width={isFooter ? 56 : 48}
      />
      <span aria-hidden="true" className="flex min-w-0 flex-col leading-none">
        <span className="flex items-baseline gap-1">
          {prefix ? (
            <span className="font-heading text-[9px] font-bold tracking-[0.06em] text-brand-orange">
              {prefix}
            </span>
          ) : null}
          <span className="font-heading text-[18px] font-bold uppercase leading-[0.9] tracking-[0.015em] sm:text-[20px]">
            {primary}
          </span>
        </span>
        {secondary ? (
          <span
            className={
              "ml-4 mt-0.5 font-heading text-[9px] font-semibold uppercase leading-none tracking-[0.14em] sm:text-[10px] " +
              (isFooter ? "text-brand-white/70" : "text-brand-dark/65")
            }
          >
            {secondary}
          </span>
        ) : null}
      </span>
    </Link>
  );
}
