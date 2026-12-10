import type { ReactNode } from "react";

export function PageHeader({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <div className="border-b border-border bg-card">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 md:py-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-teal">{eyebrow}</p>
        <h1 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">{title}</h1>
        <p className="max-w-2xl text-base text-muted-foreground">{description}</p>
        {children}
      </div>
    </div>
  );
}
