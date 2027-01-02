"use client";

import { ArrowLeftIcon } from "lucide-react";
import Link from "next/link";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import type { OccurrenceDetail } from "@/types/attendance";

interface OccurrenceHeaderProps {
  occurrence: OccurrenceDetail;
  /**
   * When provided (mentor users), only badges for groups inside this list are
   * shown. Admin / coordinator pass `undefined` and see every group that
   * belongs to the activity.
   */
  mentorGroupIds?: string[];
}

export function OccurrenceHeader({
  occurrence,
  mentorGroupIds,
}: OccurrenceHeaderProps) {
  // Database timestamps are already in El Salvador wall time.
  const formattedDate = new Date(
    `${occurrence.start_datetime}Z`,
  ).toLocaleDateString("es-SV", {
    timeZone: "UTC",
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  const capitalizedDate =
    formattedDate.charAt(0).toUpperCase() + formattedDate.slice(1);

  // For mentors, restrict the visible badges to the groups they own.
  const visibleGroups =
    mentorGroupIds === undefined
      ? occurrence.groups
      : occurrence.groups.filter((g) => mentorGroupIds.includes(g.id));

  return (
    <header className="flex flex-col gap-4 min-h-20 py-4 shrink-0 border-b">
      <div className="flex flex-wrap gap-3 items-center">
        <SidebarTrigger className="-ms-1" />
        <Button asChild variant="ghost" className="max-md:-ms-3 lg:hidden">
          <Link href="/attendance">
            <ArrowLeftIcon aria-hidden="true" />
            Actividades
          </Link>
        </Button>
        <div className="max-lg:hidden lg:contents">
          <Separator
            orientation="vertical"
            className="me-2 data-[orientation=vertical]:h-4"
          />
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem className="hidden md:block">
                <BreadcrumbLink href="/">Inicio</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator className="hidden md:block" />
              <BreadcrumbItem className="hidden md:block">
                <BreadcrumbLink href="/attendance">
                  Tomar asistencia
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator className="hidden md:block" />
              <BreadcrumbItem>
                <BreadcrumbPage>{occurrence.activity_name}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </div>

      <div className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight wrap-anywhere">
          {occurrence.activity_name}
        </h1>
        <p className="text-muted-foreground">{capitalizedDate}</p>
        <p className="text-sm text-muted-foreground tabular-nums">
          {occurrence.start_datetime.slice(11, 16)} –{" "}
          {occurrence.end_datetime.slice(11, 16)}
        </p>
        <div className="flex flex-wrap gap-2 mt-2">
          {visibleGroups.map((group) => (
            <span
              key={group.id}
              className="inline-flex max-w-full items-center rounded-full border border-blue-subtle-border wrap-anywhere bg-blue-subtle px-2.5 py-0.5 text-xs font-medium text-blue-subtle-foreground"
            >
              {group.name} ({group.club_name})
            </span>
          ))}
        </div>
      </div>
    </header>
  );
}
