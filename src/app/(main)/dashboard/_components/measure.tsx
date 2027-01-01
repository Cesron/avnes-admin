import { cn } from "@/lib/cn";

/** A 0–100 bar with its figure at the trailing edge, so rows compare at a glance. */
export function Measure({
  value,
  figure,
  tone = "primary",
}: {
  value: number | null;
  figure: string;
  tone?: "primary" | "muted";
}) {
  return (
    <div className="flex items-center gap-3">
      <div
        aria-hidden="true"
        className="h-2 min-w-0 flex-1 overflow-hidden rounded-full bg-muted"
      >
        <div
          className={cn(
            "h-full rounded-full",
            tone === "primary" ? "bg-primary" : "bg-muted-foreground",
          )}
          style={{ width: `${value ?? 0}%` }}
        />
      </div>
      <span
        className={cn(
          "min-w-16 shrink-0 text-end text-sm tabular-nums",
          value === null
            ? "text-muted-foreground"
            : tone === "primary"
              ? "font-semibold"
              : "font-medium",
        )}
      >
        {figure}
      </span>
    </div>
  );
}
