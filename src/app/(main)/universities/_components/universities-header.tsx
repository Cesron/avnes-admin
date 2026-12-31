"use client";

import { PlusCircleIcon } from "lucide-react";
import { ListHeader } from "@/components/layout/list-header";
import { Button } from "@/components/ui/button";
import { useUniversityEditor } from "../_context/university-editor";

export function UniversitiesHeader() {
  const openEditor = useUniversityEditor();

  return (
    <ListHeader title="Universidades">
      <Button onClick={() => openEditor(null)}>
        <PlusCircleIcon aria-hidden="true" />
        Agregar universidad
      </Button>
    </ListHeader>
  );
}
