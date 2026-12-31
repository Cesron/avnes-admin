"use client";

import { ArrowRightIcon } from "lucide-react";
import Link from "next/link";
import { useId } from "react";
import { EditButton } from "@/components/edit-button";
import { RecordText } from "@/components/record-text";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import type { UniversityStudentRecord } from "@/services/university-students/student-record";
import { REASON_LABELS } from "@/types/university-student";
import {
  convertGoogleDriveImageUrl,
  extractSurnames,
  getFirstInitial,
} from "@/utils/family-helpers";
import { getGraduationCountdown } from "@/utils/graduation";
import { useUniversityStudentEditor } from "../_context/university-student-editor";
import { StatusBadge } from "./status-badge";

export function UniversityStudentCard({
  student,
}: {
  student: UniversityStudentRecord;
}) {
  const openEditor = useUniversityStudentEditor();
  const headingId = useId();
  const photoUrl = convertGoogleDriveImageUrl(student.photo_url);
  const countdown = getGraduationCountdown(
    student.expected_graduation_year,
    student.status,
  );

  return (
    <article
      aria-labelledby={headingId}
      className="flex h-full flex-col overflow-hidden rounded-xl border bg-card"
    >
      <div className="relative h-56 shrink-0 bg-muted">
        <Avatar className="h-full w-full rounded-none">
          {photoUrl && (
            <AvatarImage
              src={photoUrl}
              alt={`Foto de ${student.name}`}
              className="aspect-auto object-contain"
              referrerPolicy="no-referrer"
            />
          )}
          <AvatarFallback className="rounded-none bg-muted text-4xl font-semibold text-muted-foreground">
            {getFirstInitial(student.name)}
            {getFirstInitial(extractSurnames(student.name))}
          </AvatarFallback>
        </Avatar>
        <EditButton
          className="absolute top-3 right-3 size-11 border bg-card hover:bg-accent"
          aria-label={`Editar a ${student.name}`}
          onClick={() => openEditor(student)}
        />
      </div>

      <div className="flex flex-1 flex-col gap-5 p-5 sm:p-6">
        <div className="space-y-3">
          <h2
            id={headingId}
            className="text-xl font-semibold leading-snug wrap-anywhere"
          >
            {student.name}
          </h2>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted-foreground">
            <span className="font-medium tabular-nums">{student.code}</span>
            <StatusBadge status={student.status} />
            {student.status_reason && (
              <span>{REASON_LABELS[student.status_reason]}</span>
            )}
          </div>
        </div>

        <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-3 text-sm">
          <dt className="text-muted-foreground">Universidad</dt>
          <dd className="font-medium wrap-anywhere">
            <abbr title={student.university_name} className="no-underline">
              {student.university_acronym}
            </abbr>
          </dd>
          <dt className="text-muted-foreground">Carrera</dt>
          <dd className="wrap-anywhere">{student.career}</dd>
          <dt className="text-muted-foreground">Graduación</dt>
          <dd className="tabular-nums">
            <span className="font-medium">
              {student.expected_graduation_year}
            </span>
            {countdown && (
              <span className="text-muted-foreground"> · {countdown}</span>
            )}
          </dd>
          <dt className="text-muted-foreground">Código Penpal</dt>
          <dd className="tabular-nums">
            {student.family_id ? (
              <Link
                href={`/families/${student.family_id}`}
                aria-label={`Ver familia ${student.penpal_code}`}
                className="rounded-sm font-medium underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-ring"
              >
                {student.penpal_code}
              </Link>
            ) : (
              (student.penpal_code ?? "Sin código")
            )}
          </dd>
        </dl>

        <RecordText label="Comentarios" value={student.comments} />

        <Button
          asChild
          variant="outline"
          className="mt-auto min-h-11 justify-between"
        >
          <Link
            href={`/university-students/${student.id}`}
            aria-label={`Ver perfil de ${student.name}`}
          >
            Ver perfil
            <ArrowRightIcon aria-hidden="true" />
          </Link>
        </Button>
      </div>
    </article>
  );
}
