import { UsersIcon } from "lucide-react";
import { EmptyList } from "@/components/empty-list";
import { getUsers } from "@/services/users/get-users";
import { UserCard } from "./user-card";

export async function UsersCardsGrid() {
  const users = await getUsers();

  if (users.length === 0) {
    return (
      <EmptyList icon={UsersIcon} title="No hay usuarios registrados">
        Agrega el primero con el botón de la parte superior.
      </EmptyList>
    );
  }

  return (
    <div className="grid gap-3 sm:gap-4 grid-cols-1 @lg:grid-cols-2">
      {users.map((user) => (
        <UserCard key={user.id} user={user} />
      ))}
    </div>
  );
}
