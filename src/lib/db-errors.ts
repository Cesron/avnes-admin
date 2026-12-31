import { DatabaseError } from "pg";

/** Name of the constraint or unique index a failed write violated, if any. */
export function violatedConstraint(error: unknown): string | undefined {
  return error instanceof DatabaseError ? error.constraint : undefined;
}
