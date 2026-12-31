"use client";

import { createContext, type ReactNode, use, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { University } from "@/types/university";
import type { UniversityStudent } from "@/types/university-student";
import { UniversityStudentForm } from "../_components/university-student-form";

type OpenEditor = (student: UniversityStudent | null) => void;

const UniversityStudentEditorContext = createContext<OpenEditor | null>(null);

/** Owns the only create/edit dialog of the page. Open it with null to create. */
export function UniversityStudentEditorProvider({
  universities,
  familyCodes,
  children,
}: {
  universities: University[];
  familyCodes: string[];
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [student, setStudent] = useState<UniversityStudent | null>(null);

  function openEditor(target: UniversityStudent | null) {
    setStudent(target);
    setOpen(true);
  }

  return (
    <UniversityStudentEditorContext value={openEditor}>
      {children}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {student ? "Editar universitario" : "Agregar universitario"}
            </DialogTitle>
            <DialogDescription>
              {student
                ? `Modifica los datos de ${student.name}.`
                : "Ingresa los datos del nuevo universitario."}
            </DialogDescription>
          </DialogHeader>
          <UniversityStudentForm
            student={student}
            universities={universities}
            familyCodes={familyCodes}
            onSaved={() => setOpen(false)}
          />
        </DialogContent>
      </Dialog>
    </UniversityStudentEditorContext>
  );
}

export function useUniversityStudentEditor() {
  const openEditor = use(UniversityStudentEditorContext);
  if (!openEditor) {
    throw new Error(
      "useUniversityStudentEditor must be used within a UniversityStudentEditorProvider",
    );
  }
  return openEditor;
}
