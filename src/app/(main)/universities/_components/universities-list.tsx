import { UniversityIcon } from "lucide-react";
import { EmptyList } from "@/components/empty-list";
import { getUniversities } from "@/services/universities/get-universities";
import { UniversityCard } from "./university-card";

export async function UniversitiesList() {
  const universities = await getUniversities();

  if (universities.length === 0) {
    return (
      <EmptyList icon={UniversityIcon} title="No hay universidades registradas">
        Agrega la primera para poder asignarla a los universitarios.
      </EmptyList>
    );
  }

  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground tabular-nums">
        {universities.length}{" "}
        {universities.length === 1 ? "universidad" : "universidades"}
      </p>
      <ul
        aria-label="Universidades registradas"
        className="grid grid-cols-1 gap-3 sm:gap-4 @lg:grid-cols-2"
      >
        {universities.map((university) => (
          <li key={university.id} className="min-w-0">
            <UniversityCard university={university} />
          </li>
        ))}
      </ul>
    </div>
  );
}
