"use client";

import { unstable_rethrow } from "next/navigation";
import { toast } from "sonner";
import { logoutAction } from "@/actions/logout";
import { authClient } from "@/lib/auth-client";

/** Session data and sign-out shared by the sidebar and the mobile panel. */
export function useAccount() {
  const user = authClient.useSession().data?.user;

  const initials =
    user?.name
      .split(" ")
      .slice(0, 2)
      .map((n) => n.charAt(0).toUpperCase())
      .join("") ?? "U";

  async function logout() {
    try {
      const result = await logoutAction();
      if (!result?.serverError) return;
    } catch (error) {
      unstable_rethrow(error);
    }
    toast.error("No se pudo cerrar la sesión. Inténtalo de nuevo.", {
      duration: Number.POSITIVE_INFINITY,
    });
  }

  return { user, initials, logout };
}
