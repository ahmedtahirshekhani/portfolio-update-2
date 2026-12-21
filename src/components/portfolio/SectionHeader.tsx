interface SectionHeaderProps {
  eyebrow: string;
  heading: string;
  description?: string;
}

export default function SectionHeader({
  eyebrow,
  heading,
  description,
}: SectionHeaderProps) {
  return (
    <div className="mb-10 max-w-3xl">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-[hsl(var(--accent))]">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-semibold tracking-tight text-[hsl(var(--foreground))] md:text-4xl">
        {heading}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-7 text-[hsl(var(--muted-foreground))] md:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
