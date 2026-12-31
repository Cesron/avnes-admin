import type { ReactNode } from "react";
import type { UniversityStudentProfile } from "@/services/university-students/get-university-student";
import { REASON_LABELS } from "@/types/university-student";
import { formatDate } from "@/utils/format-date";
import { getGraduationCountdown } from "@/utils/graduation";

export function StudentDetails({
  student,
}: {
  student: UniversityStudentProfile;
}) {
  const countdown = getGraduationCountdown(
    student.expected_graduation_year,
    student.status,
  );

  return (
    <div className="space-y-5">
      <dl className="grid gap-x-6 gap-y-4 text-sm sm:grid-cols-2">
        <Detail label="Universidad">
          {student.university_name}
          {student.university_name !== student.university_acronym &&
            ` (${student.university_acronym})`}
        </Detail>
        <Detail label="Carrera">{student.career}</Detail>
        <Detail
          label="Graduación esperada"
          className={student.status_reason ? undefined : "sm:col-span-2"}
        >
          <span className="font-medium tabular-nums">
            {student.expected_graduation_year}
          </span>
          {countdown && ` · ${countdown}`}
        </Detail>
        {student.status_reason && (
          <Detail label="Motivo del estado">
            {REASON_LABELS[student.status_reason]}
          </Detail>
        )}
        <Detail label="Registro">
          <CalendarDate value={student.created_on} />
        </Detail>
        <Detail label="Última actualización">
          <CalendarDate value={student.updated_on} />
        </Detail>
      </dl>

      <div className="space-y-1 border-t pt-4 text-sm">
        <h2 className="font-medium">Comentarios</h2>
        {student.comments ? (
          <p className="leading-relaxed whitespace-pre-wrap wrap-anywhere">
            {student.comments}
          </p>
        ) : (
          <p className="text-muted-foreground">Sin comentarios registrados</p>
        )}
      </div>
    </div>
  );
}

function Detail({
  label,
  className,
  children,
}: {
  label: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="wrap-anywhere">{children}</dd>
    </div>
  );
}

function CalendarDate({ value }: { value: string }) {
  return <time dateTime={value}>{formatDate(`${value}T12:00:00`)}</time>;
}
