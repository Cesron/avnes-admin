import { sql } from "@/lib/sql";
import {
  STUDENT_RECORD_COLUMNS,
  STUDENT_RECORD_SOURCE,
  type UniversityStudentRecord,
} from "./student-record";

export async function getFamilyUniversityStudents(
  familyId: string,
): Promise<UniversityStudentRecord[]> {
  const result = await sql.query<UniversityStudentRecord>(
    `SELECT ${STUDENT_RECORD_COLUMNS} FROM ${STUDENT_RECORD_SOURCE}
     WHERE f.id = $1 ORDER BY s.name, s.id`,
    [familyId],
  );
  return result.rows;
}
