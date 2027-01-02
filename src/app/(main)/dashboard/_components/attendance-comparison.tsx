"use client";

import { ArrowUpDownIcon, ArrowUpRightIcon, SearchIcon } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { SegmentedControl } from "@/components/segmented-control";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/cn";
import { type DashboardView, periodQuery } from "@/lib/dashboard-period";
import type { AttendanceBreakdown } from "@/services/dashboard/get-weekly-dashboard";
import { getClubDotColor } from "@/utils/club-colors";
import { normalizeString } from "@/utils/normalize-string";
import { Measure } from "./measure";

export type ComparisonRow = AttendanceBreakdown & { percentage: number | null };
type Order = "name" | "attendance" | "pending";

const ORDERS: Record<Order, string> = {
  name: "Nombre",
  attendance: "Mayor asistencia",
  pending: "Más pendientes",
};
/** A handful of rows reads faster than a search box. */
const SEARCH_THRESHOLD = 6;
const COLUMNS =
  "@2xl:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)_minmax(0,1fr)] @2xl:gap-x-8";

export function AttendanceComparison({
  clubs,
  groups,
  periodView,
  periodStart,
  initialView = "clubs",
}: {
  clubs: ComparisonRow[];
  groups: ComparisonRow[];
  periodView: DashboardView;
  periodStart: string;
  initialView?: "clubs" | "groups";
}) {
  const [view, setView] = useState<"clubs" | "groups">(initialView);
  const [search, setSearch] = useState("");
  const [order, setOrder] = useState<Order>("name");
  const query = normalizeString(search.trim());
  const source = view === "clubs" ? clubs : groups;
  const rows = source
    .filter((row) =>
      normalizeString(`${row.name} ${row.club_name ?? ""}`).includes(query),
    )
    .sort((a, b) => {
      if (order === "attendance")
        return (
          (b.percentage ?? -1) - (a.percentage ?? -1) ||
          a.name.localeCompare(b.name, "es")
        );
      if (order === "pending")
        return b.pending - a.pending || a.name.localeCompare(b.name, "es");
      return a.name.localeCompare(b.name, "es");
    });
  const searchable = source.length > SEARCH_THRESHOLD;
  return (
    <section
      aria-labelledby="comparison-heading"
      className="overflow-hidden rounded-xl border bg-card"
    >
      <div className="flex flex-wrap items-center gap-3 p-5 sm:px-6">
        <h2
          id="comparison-heading"
          className="me-auto text-lg font-semibold @max-lg:w-full"
        >
          Comparar asistencia
        </h2>
        <SegmentedControl
          label="Comparar por"
          value={view}
          options={[
            { value: "clubs", label: "Clubes", count: clubs.length },
            { value: "groups", label: "Grupos", count: groups.length },
          ]}
          onChange={(value) => {
            setView(value);
            setSearch("");
          }}
          className="@max-lg:w-full"
        />
        {searchable ? (
          <div className="relative min-w-0 @max-lg:w-full @lg:w-52">
            <SearchIcon
              aria-hidden="true"
              className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            />
            <Input
              type="search"
              aria-label={view === "clubs" ? "Buscar club" : "Buscar grupo"}
              placeholder={view === "clubs" ? "Buscar club…" : "Buscar grupo…"}
              className="ps-9"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        ) : null}
        <Select
          value={order}
          onValueChange={(value) => setOrder(value as Order)}
        >
          <SelectTrigger
            aria-label={`Ordenar por: ${ORDERS[order]}`}
            className="@max-lg:w-full"
          >
            <span className="flex min-w-0 items-center gap-2">
              <ArrowUpDownIcon aria-hidden="true" />
              <SelectValue>{ORDERS[order]}</SelectValue>
            </span>
          </SelectTrigger>
          <SelectContent align="end">
            {Object.entries(ORDERS).map(([value, label]) => (
              <SelectItem key={value} value={value}>
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div
        aria-hidden="true"
        className={cn(
          COLUMNS,
          "hidden border-y bg-muted/40 px-6 py-2.5 text-xs font-medium text-muted-foreground @2xl:grid",
        )}
      >
        <span>{view === "clubs" ? "Club" : "Grupo"}</span>
        <span>Asistencia</span>
        <span>Registro</span>
      </div>
      <ul className="divide-y @max-2xl:border-t">
        {rows.map((row) => (
          <li
            key={row.id}
            className={cn(COLUMNS, "grid gap-y-4 px-5 py-5 sm:px-6")}
          >
            <div className="min-w-0 space-y-1">
              <h3 className="flex min-w-0 items-baseline gap-2 font-semibold">
                <span
                  aria-hidden="true"
                  className={cn(
                    "size-2 shrink-0 -translate-y-px rounded-full",
                    getClubDotColor(row.club_name ?? row.name),
                  )}
                />
                <Link
                  className="min-w-0 rounded-sm wrap-anywhere underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-ring"
                  href={
                    view === "clubs"
                      ? `/dashboard?${periodQuery(periodView, periodStart, row.id)}`
                      : `/groups/${row.id}?${periodQuery(periodView, periodStart)}`
                  }
                >
                  {row.name}{" "}
                  <ArrowUpRightIcon
                    aria-hidden="true"
                    className="inline size-3.5 align-baseline text-muted-foreground"
                  />
                </Link>
              </h3>
              <p className="ps-4 text-sm wrap-anywhere text-muted-foreground tabular-nums">
                {view === "groups" && row.club_name
                  ? `${row.club_name} · `
                  : ""}
                {row.occurrences}{" "}
                {row.occurrences === 1 ? "actividad" : "actividades"}
              </p>
            </div>
            <div className="min-w-0 space-y-1.5">
              <p className="text-xs font-medium text-muted-foreground @2xl:sr-only">
                Asistencia
              </p>
              <Measure
                value={row.percentage}
                figure={
                  row.percentage === null ? "Sin datos" : `${row.percentage}%`
                }
              />
              {row.recorded > 0 ? (
                <p className="text-xs text-muted-foreground tabular-nums">
                  {row.present} {row.present === 1 ? "presente" : "presentes"} ·{" "}
                  {row.absent} {row.absent === 1 ? "ausente" : "ausentes"}
                  {row.excused > 0
                    ? ` · ${row.excused} ${row.excused === 1 ? "permiso" : "permisos"}`
                    : ""}
                </p>
              ) : null}
            </div>
            <div className="min-w-0 space-y-1.5">
              <p className="text-xs font-medium text-muted-foreground @2xl:sr-only">
                Registro
              </p>
              <Measure
                tone="muted"
                value={
                  row.expected ? (row.recorded / row.expected) * 100 : null
                }
                figure={`${row.recorded}/${row.expected}`}
              />
              <p
                className={cn(
                  "text-xs tabular-nums",
                  row.pending
                    ? "text-amber-subtle-foreground"
                    : "text-muted-foreground",
                )}
              >
                {row.pending
                  ? `${row.pending} por registrar`
                  : row.expected
                    ? "Completo"
                    : "Sin actividad"}
              </p>
            </div>
          </li>
        ))}
      </ul>
      {rows.length === 0 && (
        <div className="space-y-3 border-t px-6 py-10 text-center">
          <p className="text-sm text-muted-foreground">
            {query
              ? `Ningún ${view === "clubs" ? "club" : "grupo"} coincide con «${search.trim()}».`
              : `No hay ${view === "clubs" ? "clubes" : "grupos"} en esta selección.`}
          </p>
          {query && (
            <Button variant="outline" onClick={() => setSearch("")}>
              Limpiar búsqueda
            </Button>
          )}
        </div>
      )}
      <output className="sr-only">
        {query
          ? `${rows.length} de ${source.length} ${view === "clubs" ? "clubes" : "grupos"}`
          : ""}
      </output>
    </section>
  );
}
