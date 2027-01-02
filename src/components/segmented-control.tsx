import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";

export function SegmentedControl<T extends string>({
  label,
  value,
  options,
  busy,
  onChange,
  className,
}: {
  label: string;
  value: T;
  options: readonly { value: T; label: string; count?: number }[];
  busy?: boolean;
  onChange: (value: T) => void;
  className?: string;
}) {
  return (
    <fieldset
      aria-label={label}
      className={cn(
        "flex h-11 min-w-0 rounded-md bg-muted p-0.5 md:h-9",
        className,
      )}
    >
      {options.map((option) => {
        const selected = option.value === value;
        return (
          <Button
            key={option.value}
            type="button"
            variant="ghost"
            aria-pressed={selected}
            aria-disabled={busy}
            className={cn(
              "h-full min-h-0 flex-1 rounded-sm border border-transparent px-3 text-muted-foreground md:min-h-0",
              selected &&
                "border-border bg-background text-foreground shadow-xs hover:bg-background dark:bg-foreground/15 dark:hover:bg-foreground/15",
            )}
            onClick={() => {
              if (!selected) onChange(option.value);
            }}
          >
            {option.label}
            {option.count === undefined ? null : (
              <span className="text-xs tabular-nums">{option.count}</span>
            )}
          </Button>
        );
      })}
    </fieldset>
  );
}
