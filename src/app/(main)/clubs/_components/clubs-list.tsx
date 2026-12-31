import { UsersIcon } from "lucide-react";
import { EmptyList } from "@/components/empty-list";
import { getClubs } from "@/services/clubs/get-clubs";
import { ClubCard } from "./club-card";

export async function ClubsList() {
  const clubs = await getClubs();

  if (clubs.length === 0) {
    return (
      <EmptyList icon={UsersIcon} title="No hay clubes registrados">
        Agrega el primero con el botón de la parte superior.
      </EmptyList>
    );
  }

  return (
    <>
      <div className="flex items-center justify-between px-1 py-3">
        <p className="text-xs text-muted-foreground tabular-nums">
          {clubs.length} {clubs.length === 1 ? "club" : "clubes"}
        </p>
      </div>

      <ul
        aria-label="Clubes registrados"
        className="grid gap-3 sm:gap-4 grid-cols-1 @lg:grid-cols-2"
      >
        {clubs.map((club) => (
          <li key={club.id} className="min-w-0 *:h-full">
            <ClubCard club={club} />
          </li>
        ))}
      </ul>
    </>
  );
}
