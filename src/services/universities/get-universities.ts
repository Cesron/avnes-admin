import { sql } from "@/lib/sql";
import type { University } from "@/types/university";

export type UniversityWithCount = University & { student_count: number };

export async function getUniversities(): Promise<UniversityWithCount[]> {
  const result = await sql.query<UniversityWithCount>(`
    SELECT u.id, u.name, u.acronym, COUNT(s.id)::int AS student_count
    FROM universities u
    LEFT JOIN university_students s ON s.university_id = u.id
    GROUP BY u.id
    ORDER BY u.name, u.id
  `);
  return result.rows;
}
