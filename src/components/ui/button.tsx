import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-control text-sm font-semibold cursor-pointer transition-[background-color,border-color,color,transform] duration-[120ms] ease-[var(--ease-out)] active:translate-y-[1px] disabled:opacity-55 disabled:cursor-not-allowed disabled:active:translate-y-0 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "border border-ink bg-ink text-paper hover:border-ink-2 hover:bg-ink-2",
        destructive:
          "border border-destructive bg-destructive text-paper hover:opacity-90",
        outline:
          "border border-rule bg-paper-2 text-ink hover:border-ink-2 hover:bg-paper-3",
        secondary:
          "border border-rule bg-paper-2 text-ink hover:border-ink-2 hover:bg-paper-3",
        ghost: "border border-transparent text-ink-2 hover:bg-paper-2 hover:text-ink",
        link: "text-ink underline decoration-rule underline-offset-4 hover:text-signal hover:decoration-signal",
      },
      size: {
        default: "min-h-11 px-5 py-2.5",
        sm: "min-h-9 px-3.5 py-2 text-xs",
        lg: "min-h-12 px-6 py-3 text-sm",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
