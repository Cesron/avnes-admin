import { violatedConstraint } from "@/lib/db-errors";
import { sql } from "@/lib/sql";
import {
  type StatusReason,
  statusNeedsReason,
  type UniversityStudentStatus,
} from "@/types/university-student";
import { CustomError } from "@/utils/custom-error";

export type UniversityStudentInput = {
  code: string;
  name: string;
  penpalCode: string;
  universityId: string;
  career: string;
  expectedGraduationYear: number;
  status: UniversityStudentStatus;
  statusReason: StatusReason | "";
  photoUrl: string;
  comments: string;
  birthDate: string;
  phone: string;
  email: string;
  supporter: string;
  schoolReportUrl: string;
  about: string;
};

export async function createUniversityStudent(input: UniversityStudentInput) {
  const result = await sql
    .query<{ id: string }>(
      `INSERT INTO university_students (code, name, penpal_code, university_id,
         career, expected_graduation_year, status, status_reason, photo_url, comments,
         birth_date, phone, email, supporter, school_report_url, about)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16) RETURNING id`,
      toColumns(input),
    )
    .catch(rethrowKnown);
  return result.rows[0];
}

export async function updateUniversityStudent(
  id: string,
  input: UniversityStudentInput,
) {
  const result = await sql
    .query<{ id: string }>(
      `UPDATE university_students
       SET code = $1, name = $2, penpal_code = $3, university_id = $4,
         career = $5, expected_graduation_year = $6, status = $7,
         status_reason = $8, photo_url = $9, comments = $10, birth_date = $11,
         phone = $12, email = $13, supporter = $14, school_report_url = $15,
         about = $16, updated_at = NOW()
       WHERE id = $17 RETURNING id`,
      [...toColumns(input), id],
    )
    .catch(rethrowKnown);
  if (!result.rows[0]) {
    throw CustomError.notFound("El universitario no existe.");
  }
  return result.rows[0];
}

function toColumns(input: UniversityStudentInput) {
  return [
    input.code,
    input.name,
    input.penpalCode || null,
    input.universityId,
    input.career,
    input.expectedGraduationYear,
    input.status,
    // Leaving a status that requires a reason also discards the old reason.
    statusNeedsReason(input.status) ? input.statusReason || null : null,
    input.photoUrl || null,
    input.comments || null,
    input.birthDate || null,
    input.phone || null,
    input.email || null,
    input.supporter || null,
    input.schoolReportUrl || null,
    input.about || null,
  ];
}

function rethrowKnown(error: unknown): never {
  switch (violatedConstraint(error)) {
    case "university_students_code_unique":
      throw CustomError.conflict(
        "Ya existe un universitario con ese código. Usa otro código.",
      );
    case "university_students_university_fk":
      throw CustomError.badRequest("La universidad seleccionada no existe.");
    case "university_students_reason_matches_status":
      throw CustomError.badRequest("Selecciona el motivo del estado.");
    default:
      throw error;
  }
}
