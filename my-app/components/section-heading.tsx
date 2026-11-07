// components/section-heading.tsx
export function SectionHeading({
  index,
  title,
  intro,
}: {
  index: string;
  title: string;
  intro?: string;
}) {
  return (
    <div className="mb-10">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-brand">
        {index}
      </p>
      <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
        {title}
      </h2>
      {intro ? (
        <p className="mt-3 max-w-2xl text-muted-foreground">{intro}</p>
      ) : null}
    </div>
  );
}
