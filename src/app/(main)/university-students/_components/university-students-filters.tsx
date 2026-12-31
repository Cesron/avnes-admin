"use client";

import { SearchIcon } from "lucide-react";
import { useId } from "react";
import { SearchableSelect } from "@/components/searchable-select";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { University } from "@/types/university";
import {
  STATUS_LABELS,
  UNIVERSITY_STUDENT_STATUSES,
} from "@/types/university-student";

export const ALL = "all";

export function UniversityStudentsFilters({
  universities,
  search,
  universityId,
  status,
  onSearchChange,
  onUniversityChange,
  onStatusChange,
}: {
  universities: University[];
  search: string;
  universityId: string;
  status: string;
  onSearchChange: (value: string) => void;
  onUniversityChange: (value: string) => void;
  onStatusChange: (value: string) => void;
}) {
  const id = useId();

  return (
    <search className="grid gap-4 sm:grid-cols-2 lg:grid-cols-[minmax(0,2fr)_minmax(0,2fr)_minmax(0,1fr)]">
      <div className="flex flex-col gap-2 sm:col-span-2 lg:col-span-1">
        <label
          htmlFor={`${id}-search`}
          className="text-sm font-medium text-muted-foreground"
        >
          Buscar
        </label>
        <div className="relative">
          <SearchIcon
            aria-hidden="true"
            className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            id={`${id}-search`}
            placeholder="Nombre, código o carrera"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            className="pl-9"
            autoComplete="off"
          />
        </div>
      </div>

      <div className="flex min-w-0 flex-col gap-2">
        <label
          htmlFor={`${id}-university`}
          className="text-sm font-medium text-muted-foreground"
        >
          Universidad
        </label>
        <SearchableSelect
          id={`${id}-university`}
          value={universityId}
          onValueChange={onUniversityChange}
          placeholder="Seleccionar universidad"
          searchPlaceholder="Buscar por nombre o siglas..."
          options={[
            { value: ALL, label: "Todas" },
            ...universities.map((university) => ({
              value: university.id,
              label: `${university.name} (${university.acronym})`,
            })),
          ]}
        />
      </div>

      <div className="flex min-w-0 flex-col gap-2">
        <label
          htmlFor={`${id}-status`}
          className="text-sm font-medium text-muted-foreground"
        >
          Estado
        </label>
        <Select value={status} onValueChange={onStatusChange}>
          <SelectTrigger id={`${id}-status`} className="w-full">
            <SelectValue placeholder="Seleccionar estado" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ALL}>Todos</SelectItem>
            {UNIVERSITY_STUDENT_STATUSES.map((value) => (
              <SelectItem key={value} value={value}>
                {STATUS_LABELS[value]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </search>
  );
}
