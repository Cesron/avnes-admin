import { violatedConstraint } from "@/lib/db-errors";
import { sql } from "@/lib/sql";
import type { University } from "@/types/university";
import { CustomError } from "@/utils/custom-error";

type UniversityInput = Pick<University, "name" | "acronym">;

export async function createUniversity({ name, acronym }: UniversityInput) {
  const result = await sql
    .query<Pick<University, "id">>(
      "INSERT INTO universities (name, acronym) VALUES ($1, $2) RETURNING id",
      [name, acronym],
    )
    .catch(rethrowDuplicate);
  return result.rows[0];
}

export async function updateUniversity(
  id: string,
  { name, acronym }: UniversityInput,
) {
  const result = await sql
    .query<Pick<University, "id">>(
      `UPDATE universities SET name = $2, acronym = $3, updated_at = NOW()
       WHERE id = $1 RETURNING id`,
      [id, name, acronym],
    )
    .catch(rethrowDuplicate);
  if (!result.rows[0]) throw CustomError.notFound("La universidad no existe.");
  return result.rows[0];
}

function rethrowDuplicate(error: unknown): never {
  switch (violatedConstraint(error)) {
    case "universities_name_unique":
      throw CustomError.conflict("Ya existe una universidad con ese nombre.");
    case "universities_acronym_unique":
      throw CustomError.conflict("Ya existe una universidad con esas siglas.");
    default:
      throw error;
  }
}
