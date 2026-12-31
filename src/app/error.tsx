"use client";

import { ErrorState } from "@/components/error-state";

export default function AppError({ reset }: { reset: () => void }) {
  return (
    <main className="mx-auto max-w-lg px-4">
      <ErrorState
        title="No se pudo cargar AVNES"
        description="Revisa tu conexión e inténtalo de nuevo."
        reset={reset}
      />
    </main>
  );
}
