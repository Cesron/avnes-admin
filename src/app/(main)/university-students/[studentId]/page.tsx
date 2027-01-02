import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ExternalLinkIcon,
  UserRoundIcon,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FamilyOverview } from "@/app/(main)/families/_components/family-overview";
import { PhotoPreview } from "@/components/record-photo";
import { Button } from "@/components/ui/button";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { authorize } from "@/lib/auth-utils";
import { getFamiliesOptions } from "@/services/families/get-families-options";
import { getUniversities } from "@/services/universities/get-universities";
import { getUniversityStudent } from "@/services/university-students/get-university-student";
import { convertGoogleDriveImageUrl } from "@/utils/family-helpers";
import { EditUniversityStudentButton } from "../_components/edit-university-student-button";
import { StatusBadge } from "../_components/status-badge";
import { UniversityStudentEditorProvider } from "../_context/university-student-editor";
import { PeopleList } from "./_components/people-list";
import { StudentDetails } from "./_components/student-details";

export const metadata: Metadata = { title: "Perfil universitario" };

export default async function UniversityStudentProfilePage({
  params,
}: {
  params: Promise<{ studentId: string }>;
}) {
  await authorize("/university-students");
  const { studentId } = await params;
  const [student, universities, families] = await Promise.all([
    getUniversityStudent(studentId),
    getUniversities(),
    getFamiliesOptions(),
  ]);
  if (!student) notFound();

  const photoUrl = convertGoogleDriveImageUrl(student.photo_url);
  const { family, relatives } = student;

  return (
    <UniversityStudentEditorProvider
      universities={universities}
      familyCodes={families.map((option) => option.penpal_code)}
    >
      <header className="flex min-h-20 items-center gap-2 border-b py-4">
        <SidebarTrigger className="-ms-1" />
        <Button asChild variant="ghost" className="min-h-11 max-md:-ms-3">
          <Link href="/university-students">
            <ArrowLeftIcon aria-hidden="true" />
            Volver a universitarios
          </Link>
        </Button>
      </header>

      <div className="space-y-8 py-6 sm:py-8">
        <section
          aria-labelledby="student-name-heading"
          className="grid items-start gap-5 rounded-xl border bg-card p-5 sm:p-6 @xl:grid-cols-[minmax(0,14rem)_minmax(0,1fr)] lg:gap-8"
        >
          <div className="space-y-2">
            <div className="relative aspect-square max-h-72 w-full overflow-hidden rounded-lg border bg-muted">
              {photoUrl ? (
                <PhotoPreview
                  src={photoUrl}
                  title={`Foto de ${student.name}`}
                  label={`Ampliar foto de ${student.name}`}
                  sizes="(min-width: 640px) 224px, 100vw"
                  eager
                />
              ) : (
                <div className="flex h-full flex-col items-center justify-center gap-2 text-sm text-muted-foreground">
                  <UserRoundIcon aria-hidden="true" className="size-8" />
                  Sin foto
                </div>
              )}
            </div>
            {photoUrl && student.photo_url && (
              <Button asChild variant="ghost" className="min-h-11 w-full">
                <a
                  href={student.photo_url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Abrir foto original
                  <ExternalLinkIcon aria-hidden="true" />
                  <span className="sr-only"> (en otra pestaña)</span>
                </a>
              </Button>
            )}
          </div>

          <div className="min-w-0 space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="min-w-0 space-y-3">
                <h1
                  id="student-name-heading"
                  className="text-2xl font-semibold tracking-tight wrap-anywhere sm:text-3xl"
                >
                  {student.name}
                </h1>
                <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                  <span className="font-medium tabular-nums">
                    {student.code}
                  </span>
                  <StatusBadge status={student.status} />
                </div>
              </div>
              <EditUniversityStudentButton student={student} />
            </div>
            <StudentDetails student={student} />
          </div>
        </section>

        <section aria-labelledby="student-family" className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="space-y-1">
              <h2 id="student-family" className="text-lg font-semibold">
                Familia
              </h2>
              {student.penpal_code && (
                <p className="text-sm text-muted-foreground">
                  Código Penpal{" "}
                  <span className="font-medium tabular-nums text-foreground">
                    {student.penpal_code}
                  </span>
                </p>
              )}
            </div>
            {family && (
              <Button asChild variant="outline" className="min-h-11">
                <Link href={`/families/${family.id}`}>
                  Ver ficha familiar
                  <ArrowRightIcon aria-hidden="true" />
                </Link>
              </Button>
            )}
          </div>

          {family ? (
            <FamilyOverview
              family={family}
              familyName={`Familia ${family.penpal_code}`}
              historyHeading="h3"
            />
          ) : (
            <p className="rounded-xl border border-dashed p-6 text-sm text-muted-foreground">
              {student.penpal_code
                ? `La familia ${student.penpal_code} aún no está registrada. Se enlazará automáticamente cuando se cree con ese código.`
                : "Sin familia vinculada. Agrega el código Penpal para enlazarla."}
            </p>
          )}

          <PeopleList
            title="Otros universitarios de la familia"
            basePath="/university-students"
            people={relatives}
          />
          <PeopleList
            title="Niños de la familia"
            basePath="/children"
            people={family?.children ?? []}
          />
        </section>
      </div>
    </UniversityStudentEditorProvider>
  );
}
