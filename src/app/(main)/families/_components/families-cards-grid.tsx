"use client";

import { SearchXIcon, UsersIcon } from "lucide-react";
import { EmptyList } from "@/components/empty-list";
import { Button } from "@/components/ui/button";
import type { FamilyWithChildren } from "@/services/families/get-families";
import { FamilyCard } from "./family-card";

interface FamiliesCardsGridProps {
  familyList: FamilyWithChildren[];
  canCreate: boolean;
  /**
   * When true, the empty state is shown as "no matches for your filters"
   * instead of "no families registered yet".
   */
  isFiltered?: boolean;
  onClearFilters?: () => void;
}

export function FamiliesCardsGrid({
  familyList,
  canCreate,
  isFiltered = false,
  onClearFilters,
}: FamiliesCardsGridProps) {
  if (familyList.length === 0) {
    return isFiltered ? (
      <EmptyList
        icon={SearchXIcon}
        title="No se encontraron familias"
        action={
          onClearFilters && (
            <Button variant="outline" onClick={onClearFilters}>
              Limpiar búsqueda
            </Button>
          )
        }
      >
        Ninguna familia coincide con la búsqueda.
      </EmptyList>
    ) : canCreate ? (
      <EmptyList icon={UsersIcon} title="No hay familias registradas">
        Agrega la primera con el botón de la parte superior.
      </EmptyList>
    ) : (
      <EmptyList icon={UsersIcon} title="No hay familias asociadas a tus niños">
        Aquí aparecerán las familias de los niños con membresía activa en tus
        grupos.
      </EmptyList>
    );
  }

  return (
    <ul
      aria-label="Familias registradas"
      className="grid grid-cols-1 gap-4 xl:grid-cols-2"
    >
      {familyList.map((family) => (
        <li key={family.id} className="min-w-0">
          <FamilyCard family={family} />
        </li>
      ))}
    </ul>
  );
}
