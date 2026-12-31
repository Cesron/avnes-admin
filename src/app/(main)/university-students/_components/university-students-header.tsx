"use client";

import { PlusCircleIcon } from "lucide-react";
import { ListHeader } from "@/components/layout/list-header";
import { Button } from "@/components/ui/button";
import { useUniversityStudentEditor } from "../_context/university-student-editor";

export function UniversityStudentsHeader() {
  const openEditor = useUniversityStudentEditor();

  return (
    <ListHeader title="Universitarios">
      <Button onClick={() => openEditor(null)}>
        <PlusCircleIcon aria-hidden="true" />
        Agregar universitario
      </Button>
    </ListHeader>
  );
}
