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
import { UniversityForm } from "../_components/university-form";

type OpenEditor = (university: University | null) => void;

const UniversityEditorContext = createContext<OpenEditor | null>(null);

/** Owns the only create/edit dialog of the page. Open it with null to create. */
export function UniversityEditorProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [university, setUniversity] = useState<University | null>(null);

  function openEditor(target: University | null) {
    setUniversity(target);
    setOpen(true);
  }

  return (
    <UniversityEditorContext value={openEditor}>
      {children}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {university ? "Editar universidad" : "Agregar universidad"}
            </DialogTitle>
            <DialogDescription>
              El nombre y las siglas deben ser únicos en el catálogo.
            </DialogDescription>
          </DialogHeader>
          <UniversityForm
            university={university}
            onSaved={() => setOpen(false)}
          />
        </DialogContent>
      </Dialog>
    </UniversityEditorContext>
  );
}

export function useUniversityEditor() {
  const openEditor = use(UniversityEditorContext);
  if (!openEditor) {
    throw new Error(
      "useUniversityEditor must be used within a UniversityEditorProvider",
    );
  }
  return openEditor;
}
