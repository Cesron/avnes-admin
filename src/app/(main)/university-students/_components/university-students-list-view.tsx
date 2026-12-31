"use client";

import { GraduationCapIcon, SearchXIcon } from "lucide-react";
import { EmptyList } from "@/components/empty-list";
import { ListPagination } from "@/components/list-pagination";
import { CardsSkeleton } from "@/components/loading-skeletons";
import { Button } from "@/components/ui/button";
import { useListNavigation } from "@/hooks/use-list-navigation";
import type { PageResult } from "@/lib/pagination";
import type { UniversityStudentRecord } from "@/services/university-students/student-record";
import type { University } from "@/types/university";
import { UniversityStudentCard } from "./university-student-card";
import { ALL, UniversityStudentsFilters } from "./university-students-filters";

export function UniversityStudentsListView({
  page,
  universities,
}: {
  page: PageResult<UniversityStudentRecord>;
  universities: University[];
}) {
  const navigation = useListNavigation();
  const universityId = navigation.params.get("universityId") ?? ALL;
  const status = navigation.params.get("status") ?? ALL;
  const search = navigation.search.trim();
  const isFiltered = !!search || universityId !== ALL || status !== ALL;

  function setFilter(key: "universityId" | "status", value: string) {
    navigation.navigate({ [key]: value === ALL ? null : value, search });
  }

  return (
    <div className="space-y-4" aria-busy={navigation.busy}>
      <UniversityStudentsFilters
        universities={universities}
        search={navigation.search}
        universityId={universityId}
        status={status}
        onSearchChange={navigation.changeSearch}
        onUniversityChange={(value) => setFilter("universityId", value)}
        onStatusChange={(value) => setFilter("status", value)}
      />

      {navigation.busy ? (
        <CardsSkeleton kind="university-students" count={page.items.length} />
      ) : page.items.length > 0 ? (
        <ul
          aria-label="Universitarios registrados"
          className="grid grid-cols-1 gap-4 lg:grid-cols-2"
        >
          {page.items.map((student) => (
            <li key={student.id} className="min-w-0">
              <UniversityStudentCard student={student} />
            </li>
          ))}
        </ul>
      ) : isFiltered ? (
        <EmptyList
          icon={SearchXIcon}
          title="No se encontraron universitarios"
          action={
            <Button variant="outline" onClick={navigation.clearFilters}>
              Limpiar filtros
            </Button>
          }
        >
          Ningún universitario coincide con la búsqueda y los filtros.
        </EmptyList>
      ) : (
        <EmptyList
          icon={GraduationCapIcon}
          title="No hay universitarios registrados"
        >
          Agrega el primero con el botón de la parte superior.
        </EmptyList>
      )}

      <ListPagination
        {...page}
        count={page.items.length}
        busy={navigation.busy}
        onNavigate={navigation.navigate}
      />
    </div>
  );
}
