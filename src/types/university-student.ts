export const UNIVERSITY_STUDENT_STATUSES = [
  "active",
  "inactive",
  "graduated",
  "withdrew",
  "not_eligible",
  "unknown",
] as const;

export type UniversityStudentStatus =
  (typeof UNIVERSITY_STUDENT_STATUSES)[number];

export const STATUS_REASONS = [
  "personal",
  "family",
  "work",
  "moved",
  "changed_program",
  "academic",
  "funded_by_others",
  "other",
  "unknown",
] as const;

export type StatusReason = (typeof STATUS_REASONS)[number];

export const STATUS_LABELS: Record<UniversityStudentStatus, string> = {
  active: "Activo",
  inactive: "Inactivo",
  graduated: "Graduado",
  withdrew: "Withdrew",
  not_eligible: "No elegible",
  unknown: "Desconocido",
};

export const REASON_LABELS: Record<StatusReason, string> = {
  personal: "Razones personales",
  family: "Responsabilidades familiares",
  work: "Trabajo",
  moved: "Se mudó",
  changed_program: "Se cambió de programa o escuela",
  academic: "Razones académicas",
  funded_by_others: "Estudios pagados por otros",
  other: "Otros",
  unknown: "Desconocida",
};

export function isUniversityStudentStatus(
  value: string | undefined,
): value is UniversityStudentStatus {
  return UNIVERSITY_STUDENT_STATUSES.some((status) => status === value);
}

/** Mirrors the university_students_reason_matches_status database constraint. */
export function statusNeedsReason(status: UniversityStudentStatus): boolean {
  return (
    status === "inactive" || status === "not_eligible" || status === "unknown"
  );
}

export type UniversityStudent = {
  id: string;
  code: string;
  name: string;
  penpal_code: string | null;
  university_id: string;
  career: string;
  expected_graduation_year: number;
  status: UniversityStudentStatus;
  status_reason: StatusReason | null;
  photo_url: string | null;
  comments: string | null;
  /** Calendar date in YYYY-MM-DD format. */
  birth_date: string | null;
  /** Eight digits, without country code. */
  phone: string | null;
  email: string | null;
  supporter: string | null;
  school_report_url: string | null;
  about: string | null;
};
