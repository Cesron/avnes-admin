"use client";

import { CalendarOffIcon } from "lucide-react";
import { EmptyList } from "@/components/empty-list";
import type { ActivityWithDetails } from "@/services/activities/get-activities";
import { ActivityCard } from "./activity-card";

interface ActivitiesCardsGridProps {
  activityList: ActivityWithDetails[];
}

export function ActivitiesCardsGrid({
  activityList,
}: ActivitiesCardsGridProps) {
  if (activityList.length === 0) {
    return (
      <EmptyList icon={CalendarOffIcon} title="No hay actividades registradas">
        Agrega la primera con el botón de la parte superior.
      </EmptyList>
    );
  }

  return (
    <ul
      aria-label="Actividades registradas"
      className="grid gap-3 sm:gap-4 grid-cols-1 @lg:grid-cols-2"
    >
      {activityList.map((activity) => (
        <li key={activity.id} className="min-w-0 *:h-full">
          <ActivityCard activity={activity} />
        </li>
      ))}
    </ul>
  );
}
