import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

export function EmptyList({
  icon: Icon,
  title,
  children,
  action,
}: {
  icon: LucideIcon;
  title: string;
  children: ReactNode;
  /** One way out, such as clearing the filters. */
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed bg-muted/30 px-6 py-16 text-center">
      <Icon
        aria-hidden="true"
        className="mb-3 size-12 text-muted-foreground/50"
      />
      <h2 className="text-base font-medium">{title}</h2>
      <p className="mt-1 max-w-sm text-sm text-muted-foreground">{children}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
