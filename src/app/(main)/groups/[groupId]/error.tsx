"use client";

import { ErrorState } from "@/components/error-state";

export default function GroupError({ reset }: { reset: () => void }) {
  return (
    <ErrorState
      title="No se pudo cargar el grupo"
      description="Inténtalo de nuevo para consultar los niños y la asistencia de este grupo."
      reset={reset}
    />
  );
}
