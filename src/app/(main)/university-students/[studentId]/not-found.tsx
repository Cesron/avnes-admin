import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function UniversityStudentNotFound() {
  return (
    <div className="my-6 space-y-4 rounded-xl border p-6">
      <h1 className="text-xl font-semibold">Perfil no disponible</h1>
      <p className="text-sm text-muted-foreground">
        Este perfil no existe o no tienes acceso a él.
      </p>
      <Button asChild variant="outline">
        <Link href="/university-students">Volver a universitarios</Link>
      </Button>
    </div>
  );
}
