"use client";

import type * as React from "react";

import { useFieldDescription } from "@/hooks/use-field-error";
import { cn } from "@/lib/cn";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  const describedBy = useFieldDescription(
    props["aria-invalid"],
    props["aria-describedby"],
  );

  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/12 border-input h-11 md:h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-hidden file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        "focus-visible:border-ring focus-visible:ring-ring focus-visible:ring-2",
        "aria-invalid:ring-destructive aria-invalid:border-destructive",
        className,
      )}
      {...props}
      aria-describedby={describedBy}
    />
  );
}

export { Input };
