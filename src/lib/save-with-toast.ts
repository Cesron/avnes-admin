import { unstable_rethrow } from "next/navigation";
import { toast } from "sonner";

type ActionResult =
  | { serverError?: string; validationErrors?: unknown }
  | undefined;

/**
 * Runs a save action and reports it in a single toast. Errors stay until they
 * are dismissed, and a lost connection never leaves the form waiting.
 * Returns whether the data was saved.
 */
export async function saveWithToast(
  action: () => Promise<ActionResult>,
  messages: { loading: string; success: string },
): Promise<boolean> {
  // One id per action: a retry replaces the previous error.
  const id = messages.loading;
  toast.loading(messages.loading, { id, duration: Number.POSITIVE_INFINITY });

  const fail = (message: string) => {
    toast.error(message, { id, duration: Number.POSITIVE_INFINITY });
    return false;
  };

  try {
    const result = await action();
    if (result?.serverError) return fail(result.serverError);
    if (!result || result.validationErrors) {
      return fail("No se guardó. Revisa los datos e inténtalo de nuevo.");
    }
  } catch (error) {
    unstable_rethrow(error);
    return fail(
      "No se pudo conectar. Revisa tu conexión e inténtalo de nuevo.",
    );
  }

  toast.success(messages.success, { id, duration: 4000 });
  return true;
}
