import { CustomError } from "@/utils/custom-error";
import { createSafeActionClient } from "next-safe-action";

export const actionClient = createSafeActionClient({
  handleServerError(e) {
    if (e instanceof CustomError) {
      return e.message;
    }

    return "No se pudo completar la acción. Inténtalo de nuevo en unos minutos.";
  },
  throwValidationErrors: false,
});
