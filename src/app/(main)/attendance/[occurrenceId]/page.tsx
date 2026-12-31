import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import type { ComponentProps } from "react";
import { Suspense } from "react";
import { AttendanceListSkeleton } from "@/components/loading-skeletons";
import { getSessionUserInfo } from "@/lib/auth-utils";
import { getChildrenForAttendance } from "@/services/attendance/get-children-for-attendance";
import { getOccurrenceDetail } from "@/services/attendance/get-occurrence-detail";
import { AttendanceList } from "./_components/attendance-list";
import { OccurrenceHeader } from "./_components/occurrence-header";

interface OccurrencePageProps {
  params: Promise<{
    occurrenceId: string;
  }>;
}

export const metadata: Metadata = { title: "Registro de asistencia" };

export default async function OccurrencePage({ params }: OccurrencePageProps) {
  const userInfo = await getSessionUserInfo("/attendance");
  const { occurrenceId } = await params;
  if (!/^[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}$/i.test(occurrenceId)) {
    notFound();
  }

  const occurrence = await getOccurrenceDetail(occurrenceId);

  if (!occurrence) {
    notFound();
  }

  // Mentors can only see occurrences whose activity includes at least one of
  // their assigned groups. If none of the activity's groups belong to the
  // mentor, we send them back to the main attendance page.
  const mentorGroupIds =
    userInfo.role === "mentor" ? userInfo.groupIds : undefined;

  if (mentorGroupIds !== undefined) {
    const occurrenceGroupIds = occurrence.groups.map((g) => g.id);
    const hasAccess = occurrenceGroupIds.some((id) =>
      mentorGroupIds.includes(id),
    );
    if (!hasAccess) {
      redirect("/attendance");
    }
  }

  const visibleGroups = mentorGroupIds
    ? occurrence.groups.filter((g) => mentorGroupIds.includes(g.id))
    : occurrence.groups;

  // Derive the unique clubs of the activity from its groups. For mentors, we
  // derive from the (already filtered) `visibleGroups` so the dropdowns only
  // show clubs the mentor is allowed to see.
  const clubsMap = new Map<string, { id: string; name: string }>();
  for (const group of visibleGroups) {
    if (!clubsMap.has(group.club_id)) {
      clubsMap.set(group.club_id, { id: group.club_id, name: group.club_name });
    }
  }
  const visibleClubs = Array.from(clubsMap.values());

  return (
    <>
      <OccurrenceHeader
        occurrence={occurrence}
        mentorGroupIds={mentorGroupIds}
      />

      <div className="py-6">
        <Suspense fallback={<AttendanceListSkeleton />}>
          <AttendanceResults
            mentorGroupIds={mentorGroupIds}
            occurrenceId={occurrenceId}
            groups={visibleGroups}
            clubs={visibleClubs}
          />
        </Suspense>
      </div>
    </>
  );
}

async function AttendanceResults({
  mentorGroupIds,
  ...props
}: Omit<ComponentProps<typeof AttendanceList>, "initialChildren"> & {
  mentorGroupIds?: string[];
}) {
  const children = await getChildrenForAttendance(
    props.occurrenceId,
    mentorGroupIds,
  );
  return (
    <AttendanceList
      key={props.occurrenceId}
      {...props}
      initialChildren={children}
    />
  );
}
