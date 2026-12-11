import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import { Slot } from "radix-ui";

/**
 * shadcn/ui button (cva + Radix Slot), restyled for this site.
 * Height is 44px. Radius is 2px. Hover does not use transparency.
 */
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-sm text-[0.8125rem] font-medium uppercase tracking-[0.11em] no-underline transition-colors duration-200 ease-[var(--ease)] cursor-pointer outline-none select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "border border-transparent bg-primary text-primary-foreground hover:bg-primary-hover active:bg-primary",
        outline:
          "border border-foreground bg-transparent text-foreground hover:bg-muted active:bg-muted",
        secondary: "border border-transparent bg-secondary text-secondary-foreground hover:bg-muted",
        ghost:
          "border border-transparent bg-transparent text-foreground underline decoration-1 underline-offset-4 decoration-[var(--gold)] hover:decoration-foreground",
        link: "h-auto border-0 bg-transparent px-0 text-foreground underline decoration-1 underline-offset-4 decoration-[var(--gold)] hover:decoration-foreground",
      },
      size: {
        default: "h-11 px-5",
        lg: "h-12 px-7",
        icon: "size-11",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot.Root : "button";

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export { Button, buttonVariants };
