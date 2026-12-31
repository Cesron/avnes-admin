"use client";

import { ErrorState } from "@/components/error-state";

export default function SectionError({ reset }: { reset: () => void }) {
  return (
    <ErrorState
      title="No se pudo cargar esta sección"
      description="Revisa tu conexión e inténtalo de nuevo."
      reset={reset}
    />
  );
}
