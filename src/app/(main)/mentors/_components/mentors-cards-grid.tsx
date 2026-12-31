import { UsersIcon } from "lucide-react";
import { EmptyList } from "@/components/empty-list";
import type { Mentor } from "@/types/mentor";
import { MentorCard } from "./mentor-card";

interface MentorsCardsGridProps {
  mentors: Mentor[];
}

export function MentorsCardsGrid({ mentors }: MentorsCardsGridProps) {
  if (mentors.length === 0) {
    return (
      <EmptyList icon={UsersIcon} title="No hay mentoras registradas">
        Agrega la primera con el botón de la parte superior.
      </EmptyList>
    );
  }

  return (
    <div className="grid gap-3 sm:gap-4 grid-cols-1 @lg:grid-cols-2">
      {mentors.map((mentor) => (
        <MentorCard key={mentor.id} mentor={mentor} />
      ))}
    </div>
  );
}
