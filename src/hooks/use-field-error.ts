"use client";

import { createContext, useContext } from "react";

/** Id reserved by the surrounding Field for its FieldError message. */
export const FieldErrorIdContext = createContext<string | undefined>(undefined);

/** Points an invalid control at its field's error without losing its hint. */
export function useFieldDescription(
  invalid: React.AriaAttributes["aria-invalid"],
  describedBy?: string,
): string | undefined {
  const errorId = useContext(FieldErrorIdContext);
  const isInvalid = Boolean(invalid) && invalid !== "false";
  if (!errorId || !isInvalid) return describedBy;
  return describedBy ? `${describedBy} ${errorId}` : errorId;
}
