import { UsersRoundIcon } from "lucide-react";
import { EmptyList } from "@/components/empty-list";
import { getGroups } from "@/services/groups/get-groups";
import { GroupCard } from "./group-card";

export async function GroupsList() {
  const groups = await getGroups();

  if (groups.length === 0) {
    return (
      <EmptyList icon={UsersRoundIcon} title="No hay grupos registrados">
        Agrega el primero con el botón de la parte superior.
      </EmptyList>
    );
  }

  return (
    <>
      <div className="flex items-center justify-between px-1 py-3">
        <p className="text-xs text-muted-foreground tabular-nums">
          {groups.length} {groups.length === 1 ? "grupo" : "grupos"}
        </p>
      </div>

      <ul
        aria-label="Grupos registrados"
        className="grid gap-3 sm:gap-4 grid-cols-1 @lg:grid-cols-2"
      >
        {groups.map((group) => (
          <li key={group.id} className="min-w-0 *:h-full">
            <GroupCard group={group} />
          </li>
        ))}
      </ul>
    </>
  );
}
