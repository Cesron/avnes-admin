import {
  makePage,
  PAGE_SIZE,
  type PageRequest,
  type PageResult,
  readCursor,
} from "@/lib/pagination";
import { searchColumn, searchPattern } from "@/lib/search";
import { sql } from "@/lib/sql";
import { isUuid } from "@/lib/uuid";
import { isUniversityStudentStatus } from "@/types/university-student";
import {
  STUDENT_RECORD_COLUMNS,
  STUDENT_RECORD_SOURCE,
  type UniversityStudentRecord,
} from "./student-record";

type GetUniversityStudentsParams = PageRequest & {
  search?: string;
  universityId?: string;
  status?: string;
};

export async function getUniversityStudents(
  params: GetUniversityStudentsParams = {},
): Promise<PageResult<UniversityStudentRecord>> {
  const { universityId, status, search } = params;
  if (
    (universityId && !isUuid(universityId)) ||
    (status && !isUniversityStudentStatus(status))
  ) {
    return { items: [], previous: null, next: null };
  }

  const cursor = readCursor(params, /^U[0-9]{4}$/);
  const backwards = cursor?.backwards ?? false;
  const values: (string | number)[] = [];
  const conditions: string[] = [];
  if (universityId) {
    values.push(universityId);
    conditions.push(`s.university_id = $${values.length}`);
  }
  if (status) {
    values.push(status);
    conditions.push(`s.status = $${values.length}`);
  }
  if (search?.trim()) {
    values.push(searchPattern(search));
    const pattern = `$${values.length}`;
    conditions.push(`(${searchColumn("s.name")} LIKE ${pattern}
      OR ${searchColumn("s.code")} LIKE ${pattern}
      OR ${searchColumn("s.career")} LIKE ${pattern}
      OR s.penpal_code LIKE ${pattern})`);
  }
  if (cursor) {
    // Codes are unique, so they are enough to order and resume the list.
    values.push(cursor.key);
    conditions.push(`s.code ${backwards ? "<" : ">"} $${values.length}`);
  }
  values.push(PAGE_SIZE + 1);

  const result = await sql.query<
    UniversityStudentRecord & { sort_key: string }
  >(
    `
    SELECT ${STUDENT_RECORD_COLUMNS}, s.code AS sort_key
    FROM ${STUDENT_RECORD_SOURCE}
    ${conditions.length ? `WHERE ${conditions.join(" AND ")}` : ""}
    ORDER BY s.code ${backwards ? "DESC" : "ASC"}
    LIMIT $${values.length}
    `,
    values,
  );
  return makePage(result.rows, cursor);
}
