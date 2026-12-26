import type { ReactNode } from "react";

import { SectionIndex } from "@/components/site/MotionPrimitives";
import { CornerBrackets, SubpageHeaderDecor } from "@/components/site/StudioDecor";

interface PageHeaderProps {
  index: string;
  label: string;
  detail?: string | undefined;
  title: string;
  description: string;
  actions?: ReactNode | undefined;
}

export function PageHeader({
  index,
  label,
  detail,
  title,
  description,
  actions,
}: PageHeaderProps) {
  return (
    <div className="animate-fade-up relative overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-soft sm:p-8">
      <SubpageHeaderDecor />
      <CornerBrackets className="text-primary/25" />

      <div className="relative z-10 flex flex-wrap items-end justify-between gap-5">
        <div className="max-w-2xl">
          <SectionIndex index={index} label={label} detail={detail} />
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {title}
          </h1>
          <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
            {description}
          </p>
        </div>

        {actions && <div className="flex flex-wrap items-center gap-2.5">{actions}</div>}
      </div>
    </div>
  );
}
