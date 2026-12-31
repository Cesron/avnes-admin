import { FileTextIcon } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import type { UniversityStudentProfile } from "@/services/university-students/get-university-student";
import { REASON_LABELS } from "@/types/university-student";
import { calculateAge } from "@/utils/calculate-age";
import { formatDate } from "@/utils/format-date";
import { getGraduationCountdown } from "@/utils/graduation";

const MISSING = "Sin registrar";
const LINK =
  "rounded-sm underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-ring";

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
      <dl className="grid gap-x-6 gap-y-4 text-sm @3xl:grid-cols-2">
        <Detail label="Universidad">
          {student.university_name}
          {student.university_name !== student.university_acronym &&
            ` (${student.university_acronym})`}
        </Detail>
        <Detail label="Carrera">{student.career}</Detail>
        <Detail
          label="Graduación esperada"
          className={student.status_reason ? undefined : "@3xl:col-span-2"}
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
        <Detail label="Teléfono">
          {student.phone ? (
            <a
              href={`https://wa.me/503${student.phone}`}
              target="_blank"
              rel="noopener noreferrer"
              className={`${LINK} tabular-nums`}
            >
              {student.phone}
              <span className="sr-only"> (abre WhatsApp en otra pestaña)</span>
            </a>
          ) : (
            MISSING
          )}
        </Detail>
        <Detail label="Correo electrónico">
          {student.email ? (
            <a href={`mailto:${student.email}`} className={LINK}>
              {student.email}
            </a>
          ) : (
            MISSING
          )}
        </Detail>
        <Detail label="Nacimiento">
          {student.birth_date ? (
            <>
              <CalendarDate value={student.birth_date} />
              {` · ${calculateAge(new Date(`${student.birth_date}T12:00:00`))} años`}
            </>
          ) : (
            MISSING
          )}
        </Detail>
        <Detail label="Donante">{student.supporter ?? MISSING}</Detail>
        <Detail label="Registro">
          <CalendarDate value={student.created_on} />
        </Detail>
        <Detail label="Última actualización">
          <CalendarDate value={student.updated_on} />
        </Detail>
      </dl>

      {student.school_report_url && (
        <Button asChild variant="outline" className="min-h-11">
          <a
            href={student.school_report_url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <FileTextIcon aria-hidden="true" />
            Abrir reporte de notas
            <span className="sr-only"> (en otra pestaña)</span>
          </a>
        </Button>
      )}

      <LongText
        title="Sobre sus estudios"
        value={student.about}
        empty="Sin información registrada"
      />
      <LongText
        title="Comentarios"
        value={student.comments}
        empty="Sin comentarios registrados"
      />
    </div>
  );
}

function LongText({
  title,
  value,
  empty,
}: {
  title: string;
  value: string | null;
  empty: string;
}) {
  return (
    <div className="space-y-1 border-t pt-4 text-sm">
      <h2 className="font-medium">{title}</h2>
      {value ? (
        <p className="max-w-prose leading-relaxed whitespace-pre-wrap wrap-anywhere">
          {value}
        </p>
      ) : (
        <p className="text-muted-foreground">{empty}</p>
      )}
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
