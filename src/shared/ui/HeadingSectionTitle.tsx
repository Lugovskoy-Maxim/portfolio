interface TitleProps {
  title: string;
}

export default function HeadingSectionTitle({ title }: TitleProps) {
  return (
    <div className="flex w-full flex-col gap-2">
      <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--primary)]">портфолио</span>
      <h2 className="text-3xl font-semibold tracking-tight text-[var(--foreground)] sm:text-4xl">
        {title}
      </h2>
    </div>
  );
}
