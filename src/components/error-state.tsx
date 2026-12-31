"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { Button } from "@/components/ui/button";

export function ErrorState({
  title,
  description,
  reset,
}: {
  title: string;
  description: string;
  reset: () => void;
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  return (
    <div className="my-6 space-y-4 rounded-xl border p-6" role="alert">
      <h1 className="text-xl font-semibold">{title}</h1>
      <p className="text-sm text-muted-foreground">{description}</p>
      <div className="flex flex-wrap gap-3">
        <Button
          variant="outline"
          aria-disabled={pending}
          onClick={() =>
            // The server has to load the data again before the page re-renders.
            startTransition(() => {
              router.refresh();
              reset();
            })
          }
        >
          {pending ? "Reintentando…" : "Reintentar"}
        </Button>
        <Button asChild variant="ghost">
          <Link href="/">Ir a Inicio</Link>
        </Button>
      </div>
    </div>
  );
}
