"use client";

import { EditIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { UniversityStudent } from "@/types/university-student";
import { useUniversityStudentEditor } from "../_context/university-student-editor";

export function EditUniversityStudentButton({
  student,
}: {
  student: UniversityStudent;
}) {
  const openEditor = useUniversityStudentEditor();

  return (
    <Button
      variant="outline"
      className="min-h-11"
      onClick={() => openEditor(student)}
    >
      <EditIcon aria-hidden="true" />
      Editar
    </Button>
  );
}
