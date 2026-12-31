"use client";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ListPagination({
  previous,
  next,
  busy,
  count,
  onNavigate,
}: {
  previous: string | null;
  next: string | null;
  busy: boolean;
  count: number;
  onNavigate: (changes: Record<string, string | null>) => void;
}) {
  return (
    <nav
      aria-label="Paginación"
      className="flex flex-wrap items-center justify-between gap-3 border-t pt-4"
    >
      <output
        className="text-xs text-muted-foreground tabular-nums text-pretty"
        aria-live="polite"
      >
        {busy
          ? "Cargando..."
          : `${count} ${count === 1 ? "registro" : "registros"} en esta página`}
      </output>
      <div className="flex flex-wrap gap-2">
        <Button
          variant="outline"
          size="sm"
          disabled={!previous}
          aria-disabled={busy}
          onClick={() => onNavigate({ before: previous })}
        >
          <ChevronLeftIcon />
          Anterior
        </Button>
        <Button
          variant="outline"
          size="sm"
          disabled={!next}
          aria-disabled={busy}
          onClick={() => onNavigate({ after: next })}
        >
          Siguiente
          <ChevronRightIcon />
        </Button>
        {count === 0 && (
          <Button
            variant="ghost"
            size="sm"
            aria-disabled={busy}
            onClick={() => onNavigate({})}
          >
            Primera página
          </Button>
        )}
      </div>
    </nav>
  );
}
