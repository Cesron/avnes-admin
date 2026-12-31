"use client";

import { BabyIcon, SearchXIcon } from "lucide-react";
import { EmptyList } from "@/components/empty-list";
import { Button } from "@/components/ui/button";
import type { ChildWithFamily } from "@/services/children/get-children";
import { ChildCard } from "./child-card";

interface ChildrenCardsGridProps {
  childList: ChildWithFamily[];
  isMentor?: boolean;
  /**
   * When true, the empty state is shown as "no matches for your filters"
   * instead of "no children registered yet".
   */
  isFiltered?: boolean;
  onClearFilters?: () => void;
}

export function ChildrenCardsGrid({
  childList,
  isMentor = false,
  isFiltered = false,
  onClearFilters,
}: ChildrenCardsGridProps) {
  if (childList.length === 0) {
    return isFiltered ? (
      <EmptyList
        icon={SearchXIcon}
        title="No se encontraron niños"
        action={
          onClearFilters && (
            <Button variant="outline" onClick={onClearFilters}>
              Limpiar filtros
            </Button>
          )
        }
      >
        Ningún niño coincide con la búsqueda y los filtros.
      </EmptyList>
    ) : (
      <EmptyList icon={BabyIcon} title="No hay niños registrados">
        Agrega el primero con el botón de la parte superior.
      </EmptyList>
    );
  }

  return (
    <ul
      aria-label="Niños registrados"
      className="grid grid-cols-1 gap-4 lg:grid-cols-2"
    >
      {childList.map((child) => (
        <li key={child.id} className="min-w-0">
          <ChildCard
            child={child}
            canManage={!isMentor || child.group_id !== null}
          />
        </li>
      ))}
    </ul>
  );
}
