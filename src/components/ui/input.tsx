import * as React from "react";

import { cn } from "@/lib/utils";

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex min-h-11 w-full rounded-control border border-ink-muted bg-paper px-3.5 py-2 text-base text-ink transition-[background-color,border-color] duration-[120ms] ease-[var(--ease-out)] outline-2 outline-transparent -outline-offset-[3px] file:border-0 file:bg-transparent file:text-sm file:font-semibold file:text-ink placeholder:text-ink-muted hover:bg-paper-2 focus-visible:border-ink-2 focus-visible:outline-focus disabled:cursor-not-allowed disabled:opacity-55",
          className,
        )}
        ref={ref}
        {...props}
      />
    );
  },
);
Input.displayName = "Input";

export { Input };
