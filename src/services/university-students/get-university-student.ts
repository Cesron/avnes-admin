import { sql } from "@/lib/sql";
import { isUuid } from "@/lib/uuid";
import type { Family } from "@/types/family";
import {
  STUDENT_RECORD_COLUMNS,
  STUDENT_RECORD_SOURCE,
  type UniversityStudentRecord,
} from "./student-record";

type Person = { id: string; name: string };

export type UniversityStudentProfile = UniversityStudentRecord & {
  created_on: string;
  updated_on: string;
  family:
    | (Pick<
        Family,
        | "id"
        | "penpal_code"
        | "family_photo_url"
        | "family_biography_url"
        | "history"
      > & { children: Person[] })
    | null;
  /** Other university students sharing the Penpal code, linked or not. */
  relatives: Person[];
};

export async function getUniversityStudent(
  studentId: string,
): Promise<UniversityStudentProfile | null> {
  if (!isUuid(studentId)) return null;

  const result = await sql.query<UniversityStudentProfile>(
    `
    SELECT ${STUDENT_RECORD_COLUMNS},
      to_char(s.created_at, 'YYYY-MM-DD') AS created_on,
      to_char(s.updated_at, 'YYYY-MM-DD') AS updated_on,
      CASE WHEN f.id IS NOT NULL THEN json_build_object(
        'id', f.id,
        'penpal_code', f.penpal_code,
        'family_photo_url', f.family_photo_url,
        'family_biography_url', f.family_biography_url,
        'history', f.history,
        'children', COALESCE((
          SELECT json_agg(json_build_object('id', c.id, 'name', c.name)
            ORDER BY c.name, c.id)
          FROM children c WHERE c.family_id = f.id
        ), '[]'::json)
      ) END AS family,
      COALESCE((
        SELECT json_agg(json_build_object('id', r.id, 'name', r.name)
          ORDER BY r.name, r.id)
        FROM university_students r
        WHERE r.penpal_code = s.penpal_code AND r.id <> s.id
      ), '[]'::json) AS relatives
    FROM ${STUDENT_RECORD_SOURCE}
    WHERE s.id = $1
    `,
    [studentId],
  );
  return result.rows[0] ?? null;
}
