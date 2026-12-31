"use client";

import { ErrorState } from "@/components/error-state";

export default function DashboardError({ reset }: { reset: () => void }) {
  return (
    <ErrorState
      title="No se pudo cargar el dashboard"
      description="Inténtalo de nuevo para consultar los datos de asistencia."
      reset={reset}
    />
  );
}
