interface SectionHeadingProps {
  id: string;
  eyebrow: string;
  title: string;
  description?: string;
  tone?: "default" | "inverse";
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  tone = "default",
}: SectionHeadingProps) {
  const textColor = tone === "inverse" ? "text-brand-white" : "text-brand-dark";
  const mutedColor = tone === "inverse" ? "text-brand-white/70" : "text-brand-dark/65";

  return (
    <div className="max-w-3xl">
      <p className={"type-eyebrow uppercase " + mutedColor} data-aos="fade">
        {eyebrow}
      </p>
      <h2
        id={id}
        className={"type-section mt-3 " + textColor}
        data-aos="fade-up"
      >
        {title}
      </h2>
      {description ? (
        <p className={"type-body mt-4 max-w-2xl " + mutedColor} data-aos="fade">
          {description}
        </p>
      ) : null}
    </div>
  );
}
