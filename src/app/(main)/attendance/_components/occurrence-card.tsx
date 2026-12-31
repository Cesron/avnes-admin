"use client";

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import type { WeekOccurrence } from "@/types/attendance";
import { getClubDotColor } from "@/utils/club-colors";
import { ClipboardCheckIcon, ClockIcon, UsersIcon } from "lucide-react";
import Link from "next/link";

interface OccurrenceCardProps {
  occurrence: WeekOccurrence;
  /** "agenda" uses a horizontal layout that fits wide cards (mobile / list view). */
  variant?: "default" | "agenda";
}

function formatTime(datetime: string): string {
  // datetime is "YYYY-MM-DD HH:MM:SS"
  const timePart = datetime.split(" ")[1];
  if (!timePart) return "";
  const parts = timePart.split(":");
  return `${parts[0]}:${parts[1]}`;
}

function parseGroupNames(groupNames: string): string[] {
  return groupNames
    .split(",")
    .map((name) => name.trim())
    .filter((name) => name.length > 0);
}

function GroupNamesDisplay({ groupNames }: { groupNames: string }) {
  const groups = parseGroupNames(groupNames);

  if (groups.length === 0) {
    return <span className="truncate">—</span>;
  }

  if (groups.length === 1) {
    return <span className="truncate">{groups[0]}</span>;
  }

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <span className="cursor-default truncate tabular-nums">
          Varios grupos ({groups.length})
        </span>
      </TooltipTrigger>
      <TooltipContent side="bottom" className="max-w-xs">
        <p className="font-medium mb-1">Grupos:</p>
        <ul className="space-y-0.5">
          {groups.map((name) => (
            <li key={name} className="text-xs">
              • {name}
            </li>
          ))}
        </ul>
      </TooltipContent>
    </Tooltip>
  );
}

export function OccurrenceCard({
  occurrence,
  variant = "default",
}: OccurrenceCardProps) {
  const startTime = formatTime(occurrence.start_datetime);
  const endTime = formatTime(occurrence.end_datetime);
  const hasAttendance = occurrence.attendance_count > 0;

  if (variant === "agenda") {
    return (
      <Link
        href={`/attendance/${occurrence.occurrence_id}`}
        className="block rounded-md border bg-card p-3 transition-colors hover:bg-accent/50 active:bg-accent"
      >
        <div className="flex items-start gap-3">
          {/* Time column */}
          <div className="flex shrink-0 flex-col items-center justify-center rounded-md bg-muted/60 px-2 py-1.5 min-w-[58px]">
            <ClockIcon className="size-3 text-muted-foreground" />
            <span className="mt-0.5 text-xs font-semibold tabular-nums text-foreground">
              {startTime}
            </span>
            <span className="text-xs text-muted-foreground tabular-nums">
              {endTime}
            </span>
          </div>

          {/* Content */}
          <div className="min-w-0 flex-1 space-y-1.5">
            <h3 className="text-sm font-semibold leading-snug wrap-anywhere">
              {occurrence.activity_name}
            </h3>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
              <div className="flex items-center gap-1 min-w-0">
                <UsersIcon className="size-3 shrink-0" />
                <span className="truncate max-w-[140px] sm:max-w-[200px]">
                  <GroupNamesDisplay groupNames={occurrence.group_names} />
                </span>
              </div>
              <div className="flex items-center gap-1 min-w-0">
                <span
                  className={`size-2 rounded-full shrink-0 ${getClubDotColor(occurrence.club_names)}`}
                />
                <span className="truncate max-w-[140px] sm:max-w-[200px]">
                  {occurrence.club_names}
                </span>
              </div>
            </div>

            {hasAttendance && (
              <div className="flex items-center gap-1 text-xs text-green-subtle-foreground">
                <ClipboardCheckIcon className="size-3" />
                <span className="tabular-nums">
                  Asistencia ({occurrence.attendance_count})
                </span>
              </div>
            )}
          </div>
        </div>
      </Link>
    );
  }

  // Calendar grid: a narrow day cell keeps the time and the name; the rest
  // appears once the cell itself has room for it.
  return (
    <Link
      href={`/attendance/${occurrence.occurrence_id}`}
      className="block rounded-md border p-1 transition-colors hover:bg-accent/50 @[7rem]:p-2.5"
    >
      <div className="space-y-1">
        <h3 className="line-clamp-3 text-xs font-semibold leading-snug hyphens-auto break-words @[7rem]:line-clamp-2 @[7rem]:text-sm">
          {occurrence.activity_name}
        </h3>

        <div className="flex items-center gap-1 text-xs text-muted-foreground tabular-nums">
          <span className="whitespace-nowrap">
            {startTime}
            <span className="hidden @[7rem]:inline"> – {endTime}</span>
          </span>
        </div>

        <div className="hidden min-w-0 items-center gap-1 text-xs text-muted-foreground @[7rem]:flex">
          <UsersIcon className="size-3 shrink-0" />
          <span className="min-w-0 flex-1 truncate">
            <GroupNamesDisplay groupNames={occurrence.group_names} />
          </span>
        </div>

        <div className="hidden min-w-0 items-center gap-1 text-xs text-muted-foreground @[7rem]:flex">
          <span
            className={`size-2 shrink-0 rounded-full ${getClubDotColor(occurrence.club_names)}`}
          />
          <span className="min-w-0 flex-1 truncate">
            {occurrence.club_names}
          </span>
        </div>

        {hasAttendance && (
          <div className="flex items-center gap-1 text-xs text-green-subtle-foreground">
            <ClipboardCheckIcon className="size-3 shrink-0" />
            <span className="tabular-nums">
              <span className="sr-only">Asistencia: </span>
              {occurrence.attendance_count}
            </span>
          </div>
        )}
      </div>
    </Link>
  );
}
