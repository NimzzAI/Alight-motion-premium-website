import type { ReactNode } from "react";

interface PageHeaderProps {
  index?: string;
  label?: string;
  detail?: string | undefined;
  title: string;
  description: string;
  actions?: ReactNode | undefined;
}

export function PageHeader({ title, description, actions }: PageHeaderProps) {
  return (
    <header className="border-b border-ink pb-8">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div className="max-w-3xl">
          <h1
            className="editorial-heading text-ink"
            style={{ fontSize: "var(--text-display-s)", maxWidth: "24ch" }}
          >
            {title}
          </h1>
          <p className="lead mt-4">{description}</p>
        </div>

        {actions && <div className="flex flex-wrap items-center gap-3">{actions}</div>}
      </div>
    </header>
  );
}
