import type { LucideIcon } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/cn";

type KpiCardProps = {
  title: string;
  value: string | number;
  description?: string;
  icon: LucideIcon;
  /** Tailwind classes for the icon container background, e.g. "bg-blue-subtle text-blue-subtle-foreground" */
  iconClassName?: string;
};

export function KpiCard({
  title,
  value,
  description,
  icon: Icon,
  iconClassName,
}: KpiCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        <div
          className={cn(
            "flex size-9 items-center justify-center rounded-lg border",
            iconClassName ??
              "border-blue-subtle-border bg-blue-subtle text-blue-subtle-foreground",
          )}
        >
          <Icon className="size-5" />
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-semibold tracking-tight tabular-nums">
          {value}
        </div>
        {description && (
          <CardDescription className="mt-1 tabular-nums">
            {description}
          </CardDescription>
        )}
      </CardContent>
    </Card>
  );
}
