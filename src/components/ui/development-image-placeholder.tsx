interface DevelopmentImagePlaceholderProps {
  label: string;
  className?: string;
}

export function DevelopmentImagePlaceholder({
  label,
  className = "",
}: DevelopmentImagePlaceholderProps) {
  return (
    <div
      role="img"
      aria-label={label}
      className={
        "relative flex aspect-[4/3] min-h-48 items-end overflow-hidden border border-brand-dark/10 bg-brand-dark/[0.035] p-5 text-brand-dark " +
        className
      }
    >
      <span
        className="absolute right-5 top-5 h-12 w-12 border-4 border-brand-orange sm:h-16 sm:w-16"
        aria-hidden="true"
      />
      <span
        className="absolute bottom-16 left-5 h-1/2 w-1/3 border-l border-t border-brand-dark/10"
        aria-hidden="true"
      />
      <span className="type-ui relative z-10 max-w-xs border-l-2 border-brand-orange pl-3 font-semibold uppercase tracking-[0.08em] text-brand-dark/65">
        {label}
      </span>
    </div>
  );
}
