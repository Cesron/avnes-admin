import type { UniversityStudent } from "@/types/university-student";

export type UniversityStudentRecord = UniversityStudent & {
  university_name: string;
  university_acronym: string;
  /** Null when the Penpal code does not match a registered family. */
  family_id: string | null;
};

/** Requires the aliases s (student), u (university) and f (family). */
export const STUDENT_RECORD_COLUMNS = `
  s.id, s.code, s.name, s.penpal_code, s.university_id, s.career,
  s.expected_graduation_year, s.status, s.status_reason, s.photo_url,
  s.comments, to_char(s.birth_date, 'YYYY-MM-DD') AS birth_date, s.phone,
  s.email, s.supporter, s.school_report_url, s.about, u.name AS university_name, u.acronym AS university_acronym,
  f.id AS family_id`;

export const STUDENT_RECORD_SOURCE = `
  university_students s
  JOIN universities u ON u.id = s.university_id
  LEFT JOIN families f ON f.penpal_code = s.penpal_code`;
