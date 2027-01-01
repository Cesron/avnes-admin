import { format } from "date-fns";
import { es } from "date-fns/locale";
import { CalendarDaysIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { DashboardSkeleton } from "@/components/loading-skeletons";
import { Button } from "@/components/ui/button";
import { getSessionUserInfo, verifySession } from "@/lib/auth-utils";
import { dashboardPeriod } from "@/lib/dashboard-period";
import { type SearchParams, singleParam } from "@/lib/pagination";
import { getClubsOptions } from "@/services/clubs/get-clubs-options";
import { AdminDashboard } from "./_components/admin-dashboard";
import { AdminDashboardSkeleton } from "./_components/admin-dashboard-skeleton";
import { DashboardFilters } from "./_components/dashboard-filters";
import { DashboardHeader } from "./_components/dashboard-header";
import { MentorDashboard } from "./_components/mentor-dashboard";

export const metadata: Metadata = { title: "Dashboard" };

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const query = await searchParams;
  const [session, userInfo] = await Promise.all([
    verifySession(),
    getSessionUserInfo(),
  ]);

  const userName = session.user.name ?? "";
  const firstName = userName.split(" ")[0] || userName;

  const todayLabel = format(new Date(), "EEEE d 'de' MMMM, yyyy", {
    locale: es,
  });

  const isMentor = userInfo.role === "mentor";
  const subtitle = isMentor
    ? userInfo.groupIds.length === 0
      ? "No tienes grupos asignados"
      : `Tus grupos • ${todayLabel}`
    : "Supervisión de clubes y grupos";

  return (
    <>
      <DashboardHeader userName={firstName} subtitle={subtitle} />

      <div className="py-6">
        {isMentor ? (
          <Suspense fallback={<DashboardSkeleton mentor />}>
            <MentorDashboard groupIds={userInfo.groupIds} />
          </Suspense>
        ) : userInfo.role === "admin" || userInfo.role === "coordinator" ? (
          <AdminReport query={query} />
        ) : (
          <p className="text-sm text-muted-foreground">
            Tu cuenta no tiene un rol habilitado para consultar este dashboard.
          </p>
        )}
      </div>
    </>
  );
}

/** The filters stay mounted while only the results below them reload. */
async function AdminReport({ query }: { query: SearchParams }) {
  const viewInput = singleParam(query.view);
  const { view, current, period } = dashboardPeriod(
    viewInput,
    singleParam(viewInput === "month" ? query.month : query.week),
  );
  const clubs: { id: string; name: string }[] = await getClubsOptions();
  const clubInput = singleParam(query.club);
  const clubId = clubs.find((item) => item.id === clubInput)?.id;

  return (
    <div className="space-y-6 pb-8">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3">
        <h1 className="text-3xl font-semibold tracking-tight">
          Asistencia {view === "month" ? "mensual" : "semanal"}
        </h1>
        <Button asChild variant="outline">
          <Link href="/attendance">
            <CalendarDaysIcon aria-hidden="true" />
            Ver actividades
          </Link>
        </Button>
      </div>
      <DashboardFilters
        view={view}
        start={period.start}
        currentStart={current.start}
        today={current.today}
        clubId={clubId}
        clubs={clubs}
      />
      <Suspense
        key={`${view}:${period.start}:${clubId ?? "all"}`}
        fallback={<AdminDashboardSkeleton />}
      >
        <AdminDashboard view={view} period={period} clubId={clubId} />
      </Suspense>
    </div>
  );
}
