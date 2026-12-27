import * as React from "react";

import { cn } from "@/lib/utils";

const Textarea = React.forwardRef<HTMLTextAreaElement, React.ComponentProps<"textarea">>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
        className={cn(
          "flex min-h-[72px] w-full rounded-control border border-ink-muted bg-paper px-3.5 py-2.5 text-base text-ink transition-[background-color,border-color] duration-[120ms] ease-[var(--ease-out)] outline-2 outline-transparent -outline-offset-[3px] placeholder:text-ink-muted hover:bg-paper-2 focus-visible:border-ink-2 focus-visible:outline-focus disabled:cursor-not-allowed disabled:opacity-55",
          className,
        )}
        ref={ref}
        {...props}
      />
    );
  },
);
Textarea.displayName = "Textarea";

export { Textarea };
