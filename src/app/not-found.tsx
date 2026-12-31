import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "Página no encontrada" };

export default function NotFound() {
  return (
    <main className="mx-auto max-w-lg px-4">
      <div className="my-6 space-y-4 rounded-xl border p-6">
        <h1 className="text-xl font-semibold">Página no encontrada</h1>
        <p className="text-sm text-muted-foreground">
          La dirección no existe o el registro ya no está disponible.
        </p>
        <Button asChild variant="outline">
          <Link href="/">Ir a Inicio</Link>
        </Button>
      </div>
    </main>
  );
}
