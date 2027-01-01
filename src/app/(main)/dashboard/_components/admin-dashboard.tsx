import {
  ArrowRightIcon,
  CalendarSearchIcon,
  CheckCircle2Icon,
  InfoIcon,
} from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import {
  type DashboardView,
  periodQuery,
  shiftPeriod,
} from "@/lib/dashboard-period";
import {
  attendancePercentage,
  getWeeklyDashboard,
} from "@/services/dashboard/get-weekly-dashboard";
import { AttendanceComparison } from "./attendance-comparison";

const dayFormatter = new Intl.DateTimeFormat("es-SV", {
  weekday: "long",
  day: "numeric",
  month: "long",
  timeZone: "UTC",
});
function dayLabel(date: string) {
  const label = dayFormatter.format(new Date(`${date}T12:00:00Z`));
  return label.charAt(0).toUpperCase() + label.slice(1);
}

export async function AdminDashboard({
  view,
  period,
  clubId,
}: {
  view: DashboardView;
  period: { start: string; endExclusive: string };
  clubId?: string;
}) {
  const monthly = view === "month";
  const data = await getWeeklyDashboard(
    period.start,
    period.endExclusive,
    clubId,
  );
  const s = data.summary;
  const attendance = attendancePercentage(s);
  const capture = s.expected
    ? Math.round((s.recorded / s.expected) * 100)
    : null;

  if (s.expected === 0) {
    const previousParams = periodQuery(
      view,
      shiftPeriod(view, period.start, -1),
      clubId,
    );
    return (
      <div className="flex flex-col items-center gap-5 rounded-xl border bg-card px-5 py-14 text-center">
        <div
          aria-hidden="true"
          className="flex size-12 items-center justify-center rounded-full border border-blue-subtle-border bg-blue-subtle text-blue-subtle-foreground"
        >
          <CalendarSearchIcon className="size-5" />
        </div>
        <div className="space-y-1.5">
          <h2 className="text-lg font-semibold">
            Sin asistencia en este período
          </h2>
          <p className="mx-auto max-w-md text-sm text-muted-foreground">
            El informe aparece cuando finaliza la primera actividad. Consulta
            uno anterior o revisa las actividades programadas.
          </p>
        </div>
        <Button asChild variant="outline">
          <Link href={`/dashboard?${previousParams}`} scroll={false}>
            Ver {monthly ? "mes" : "semana"} anterior
          </Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <section
        aria-label={monthly ? "Resumen mensual" : "Resumen semanal"}
        className="overflow-hidden rounded-xl border bg-card"
      >
        <dl className="grid divide-y @xl:grid-cols-3 @xl:divide-x @xl:divide-y-0">
          <Metric
            label="Asistencia"
            value={attendance === null ? "Sin datos" : `${attendance}%`}
            bar={attendance ?? 0}
            barClassName="bg-primary"
          >
            {s.present} {s.present === 1 ? "presente" : "presentes"} ·{" "}
            {s.absent} {s.absent === 1 ? "ausente" : "ausentes"}
          </Metric>
          <Metric
            label="Registro completado"
            value={`${capture}%`}
            bar={capture ?? 0}
            barClassName="bg-muted-foreground"
          >
            {s.recorded} de {s.expected} registros esperados
          </Metric>
          <Metric label="Por registrar" value={s.pending}>
            {data.pendingCount ? (
              <a
                href="#pending-attendance"
                className="rounded-sm font-medium text-blue-subtle-foreground underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-ring"
              >
                Ver {data.pendingCount}{" "}
                {data.pendingCount === 1
                  ? "actividad pendiente"
                  : "actividades pendientes"}
              </a>
            ) : (
              "Todo está al día"
            )}
          </Metric>
        </dl>
        {s.pending > 0 ? (
          <p className="flex items-start gap-2 border-t border-amber-subtle-border bg-amber-subtle px-5 py-3 text-sm text-amber-subtle-foreground sm:px-6">
            <InfoIcon aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
            Los porcentajes pueden cambiar al completar el registro. Un
            pendiente no cuenta como ausencia.
          </p>
        ) : null}
      </section>
      <AttendanceComparison
        key={`${view}:${period.start}:${clubId ?? "all"}`}
        clubs={data.clubs.map((row) => ({
          ...row,
          percentage: attendancePercentage(row),
        }))}
        groups={data.groups.map((row) => ({
          ...row,
          percentage: attendancePercentage(row),
        }))}
        periodView={view}
        periodStart={period.start}
        initialView={clubId ? "groups" : "clubs"}
      />
      <section
        id="pending-attendance"
        aria-labelledby="pending-heading"
        className="scroll-mt-6 space-y-4"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="pending-heading" className="text-lg font-semibold">
            Completar registros
          </h2>
          <p className="text-sm text-muted-foreground">
            Actividades finalizadas {monthly ? "del mes" : "de la semana"}
          </p>
        </div>
        {data.pending.length ? (
          <ul className="divide-y rounded-xl border bg-card px-5 sm:px-6">
            {data.pending.map((item) => (
              <li
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-4 py-4"
              >
                <div className="min-w-0 flex-1 basis-60 space-y-1">
                  <h3 className="text-sm font-semibold break-words">
                    {item.name}
                  </h3>
                  <p className="text-sm text-muted-foreground break-words">
                    {dayLabel(item.date)} · {item.groups}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-4">
                  <span className="text-sm tabular-nums text-amber-subtle-foreground">
                    {item.pending} de {item.expected} por registrar
                  </span>
                  <Button asChild variant="outline">
                    <Link href={`/attendance/${item.id}`}>
                      Completar
                      <ArrowRightIcon aria-hidden="true" />
                    </Link>
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <div className="flex items-center gap-3 rounded-xl border bg-card px-5 py-5">
            <CheckCircle2Icon
              aria-hidden="true"
              className="size-5 shrink-0 text-muted-foreground"
            />
            <p className="text-sm text-muted-foreground">
              Todos los registros de esta selección están completos.
            </p>
          </div>
        )}
        {data.pendingCount > 8 && (
          <p className="text-sm text-muted-foreground">
            Se muestran las 8 actividades más antiguas de {data.pendingCount}{" "}
            con registros pendientes.
          </p>
        )}
      </section>
      <details className="border-t pt-4 text-sm text-muted-foreground">
        <summary className="w-fit cursor-pointer rounded-sm py-2 font-medium text-foreground focus-visible:outline-2 focus-visible:outline-ring">
          Cómo se calcula este informe
        </summary>
        <div className="mt-3 max-w-prose space-y-2 leading-relaxed">
          <p>
            La asistencia es presentes / (presentes + ausentes). Los {s.excused}{" "}
            permisos registrados no entran en ese porcentaje. El avance del
            registro incluye presentes, ausentes y permisos.
          </p>
          <p>
            {monthly
              ? "Mes calendario, del primer al último día"
              : "Semana de lunes a domingo"}
            , hora de El Salvador. Se incluyen solo actividades finalizadas y se
            excluyen las canceladas. Cada registro corresponde a un niño y una
            fecha de actividad.
          </p>
          <p>
            Los desgloses usan las asignaciones actuales de grupos. Un niño en
            varios grupos se cuenta una sola vez en el total general; los
            subtotales de grupos pueden solaparse.
          </p>
        </div>
      </details>
    </div>
  );
}

function Metric({
  label,
  value,
  bar,
  barClassName,
  children,
}: {
  label: string;
  value: ReactNode;
  bar?: number;
  barClassName?: string;
  children: ReactNode;
}) {
  return (
    <div className="space-y-2 p-5 sm:px-6">
      <dt className="text-sm font-medium text-muted-foreground">{label}</dt>
      <dd className="text-3xl font-semibold tracking-tight tabular-nums">
        {value}
      </dd>
      <dd className="space-y-2.5 text-sm text-muted-foreground tabular-nums">
        {bar === undefined ? null : (
          <div
            aria-hidden="true"
            className="h-2 overflow-hidden rounded-full bg-muted"
          >
            <div
              className={cn("h-full rounded-full", barClassName)}
              style={{ width: `${bar}%` }}
            />
          </div>
        )}
        <p>{children}</p>
      </dd>
    </div>
  );
}
