import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/cn";

const badgeVariants = cva(
  "inline-flex items-center justify-center rounded-full border px-2 py-0.5 text-xs font-medium w-fit whitespace-nowrap shrink-0 [&>svg]:size-3 gap-1 [&>svg]:pointer-events-none focus-visible:border-ring focus-visible:ring-ring focus-visible:ring-2 aria-invalid:ring-destructive aria-invalid:border-destructive transition-[color,box-shadow] overflow-hidden",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-primary text-primary-foreground [a&]:hover:bg-primary/90",
        secondary:
          "border-transparent bg-secondary text-secondary-foreground [a&]:hover:bg-secondary/90",
        destructive:
          "border-transparent bg-destructive text-white [a&]:hover:bg-destructive/90 focus-visible:ring-destructive dark:bg-destructive/60",
        outline:
          "text-foreground [a&]:hover:bg-accent [a&]:hover:text-accent-foreground",
        "green-subtle":
          "border-green-subtle-border bg-green-subtle text-green-subtle-foreground [--badge-dot:var(--green-solid)] [a&]:hover:bg-green-subtle/90",
        "blue-subtle":
          "border-blue-subtle-border bg-blue-subtle text-blue-subtle-foreground [--badge-dot:var(--blue-solid)] [a&]:hover:bg-blue-subtle/90",
        "purple-subtle":
          "border-purple-subtle-border bg-purple-subtle text-purple-subtle-foreground [--badge-dot:var(--purple-solid)] [a&]:hover:bg-purple-subtle/90",
        "pink-subtle":
          "border-pink-subtle-border bg-pink-subtle text-pink-subtle-foreground [--badge-dot:var(--pink-solid)] [a&]:hover:bg-pink-subtle/90",
        "amber-subtle":
          "border-amber-subtle-border bg-amber-subtle text-amber-subtle-foreground [--badge-dot:var(--amber-solid)] [a&]:hover:bg-amber-subtle/90",
        "red-subtle":
          "border-red-subtle-border bg-red-subtle text-red-subtle-foreground [--badge-dot:var(--red-solid)] [a&]:hover:bg-red-subtle/90",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

function Badge({
  className,
  variant,
  asChild = false,
  dot = false,
  children,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & {
    asChild?: boolean;
    /** Solid marker in the variant's hue, for club identity and status. */
    dot?: boolean;
  }) {
  const Comp = asChild ? Slot : "span";

  return (
    <Comp
      data-slot="badge"
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    >
      {dot && !asChild ? (
        <span
          aria-hidden="true"
          className="size-1.5 shrink-0 rounded-full bg-(--badge-dot,var(--muted-foreground))"
        />
      ) : null}
      {children}
    </Comp>
  );
}

export { Badge, badgeVariants };
