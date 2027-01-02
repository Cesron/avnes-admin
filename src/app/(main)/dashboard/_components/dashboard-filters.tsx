"use client";

import {
  CalendarDaysIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  RotateCcwIcon,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useRef, useTransition } from "react";
import { SegmentedControl } from "@/components/segmented-control";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  type DashboardView,
  periodLabel,
  periodQuery,
  shiftPeriod,
} from "@/lib/dashboard-period";
import { dashboardWeek } from "@/lib/dashboard-week";
import { getClubDotColor } from "@/utils/club-colors";

const RECENT_PERIODS = 12;
const VIEWS = [
  { value: "week", label: "Semana" },
  { value: "month", label: "Mes" },
] as const;

export function DashboardFilters({
  view,
  start,
  currentStart,
  today,
  clubId,
  clubs,
  pathname = "/dashboard",
}: {
  view: DashboardView;
  start: string;
  currentStart: string;
  today: string;
  clubId?: string;
  clubs?: { id: string; name: string }[];
  pathname?: string;
}) {
  const router = useRouter();
  const periodRef = useRef<HTMLButtonElement>(null);
  const [pending, startTransition] = useTransition();
  const monthly = view === "month";
  const club = clubs?.find((item) => item.id === clubId);
  const isCurrent = start === currentStart;
  const currentLabel = monthly ? "Este mes" : "Esta semana";

  const periods = Array.from({ length: RECENT_PERIODS }, (_, index) =>
    shiftPeriod(view, currentStart, -index),
  );
  // An older period reached with the arrows still has to appear as selected.
  if (!periods.includes(start)) periods.push(start);

  function navigate(
    nextStart: string,
    nextClub: string | null = clubId ?? null,
    nextView = view,
  ) {
    const params = periodQuery(nextView, nextStart, nextClub);
    startTransition(() =>
      router.push(`${pathname}?${params}`, { scroll: false }),
    );
  }

  return (
    <search
      aria-label="Filtros del informe"
      aria-busy={pending}
      className="flex flex-wrap items-center gap-3"
    >
      <output className="sr-only">{pending ? "Actualizando…" : ""}</output>
      <div className="flex h-11 w-full min-w-0 items-center rounded-md border border-input shadow-xs @lg:w-auto md:h-9 dark:bg-input/12">
        <Button
          variant="ghost"
          size="icon"
          className="h-full rounded-e-none md:h-full"
          aria-label={monthly ? "Mes anterior" : "Semana anterior"}
          aria-disabled={pending}
          onClick={() => navigate(shiftPeriod(view, start, -1))}
        >
          <ChevronLeftIcon />
        </Button>
        <Select value={start} onValueChange={(value) => navigate(value)}>
          <SelectTrigger
            ref={periodRef}
            aria-label={`Período: ${periodLabel(view, start)}`}
            className="min-w-0 flex-1 justify-center rounded-none border-x border-y-0 border-border px-3 font-medium @max-sm:px-2 @max-xs:gap-1 @max-xs:text-xs tabular-nums shadow-none data-[size=default]:h-full hover:bg-accent md:data-[size=default]:h-full @lg:min-w-56 dark:bg-transparent dark:hover:bg-accent/50"
          >
            <CalendarDaysIcon aria-hidden="true" className="@max-sm:hidden" />
            <SelectValue>
              <span className="inline-block truncate first-letter:uppercase">
                {periodLabel(view, start)}
              </span>
            </SelectValue>
          </SelectTrigger>
          <SelectContent className="max-h-80">
            {periods.map((period) => (
              <SelectItem key={period} value={period} className="tabular-nums">
                <span className="inline-block first-letter:uppercase">
                  {periodLabel(view, period)}
                </span>
                {period === currentStart ? (
                  <span className="text-xs text-muted-foreground">
                    {currentLabel}
                  </span>
                ) : null}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Button
          variant="ghost"
          size="icon"
          className="h-full rounded-s-none md:h-full"
          aria-label={monthly ? "Mes siguiente" : "Semana siguiente"}
          disabled={start >= currentStart}
          aria-disabled={pending}
          onClick={() => navigate(shiftPeriod(view, start, 1))}
        >
          <ChevronRightIcon />
        </Button>
      </div>
      <SegmentedControl
        label="Ver por"
        value={view}
        options={VIEWS}
        busy={pending}
        onChange={(option) => {
          const anchor = isCurrent ? today : start;
          navigate(
            option === "month"
              ? `${anchor.slice(0, 7)}-01`
              : dashboardWeek(anchor).start,
            clubId,
            option,
          );
        }}
      />
      {clubs ? (
        <Select
          value={clubId ?? "all"}
          onValueChange={(value) =>
            navigate(start, value === "all" ? null : value)
          }
        >
          <SelectTrigger
            aria-label={`Club: ${club?.name ?? "Todos"}`}
            className="min-w-32 max-w-full grow @lg:max-w-64 @lg:grow-0"
          >
            <span className="flex min-w-0 items-center gap-2">
              <span className="text-muted-foreground">Club</span>
              <SelectValue>
                <ClubOption name={club?.name} />
              </SelectValue>
            </span>
          </SelectTrigger>
          <SelectContent align="start">
            <SelectItem value="all">Todos</SelectItem>
            {clubs.map((item) => (
              <SelectItem key={item.id} value={item.id}>
                <ClubOption name={item.name} />
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      ) : null}
      {isCurrent ? null : (
        <Button
          variant="ghost"
          className="text-muted-foreground"
          aria-disabled={pending}
          onClick={() => {
            // This button leaves once the current period loads.
            periodRef.current?.focus();
            navigate(currentStart);
          }}
        >
          <RotateCcwIcon aria-hidden="true" />
          {currentLabel}
        </Button>
      )}
    </search>
  );
}

function ClubOption({ name }: { name?: string }) {
  if (!name) return <span className="truncate font-medium">Todos</span>;
  return (
    <span className="flex min-w-0 items-center gap-2">
      <span
        aria-hidden="true"
        className={`size-2 shrink-0 rounded-full ${getClubDotColor(name)}`}
      />
      <span className="truncate font-medium">{name}</span>
    </span>
  );
}
