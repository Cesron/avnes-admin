import { localToday } from "@/lib/dashboard-week";
import type { UniversityStudentStatus } from "@/types/university-student";

/** Year in El Salvador, so servers running in UTC do not change it early. */
export function getCurrentYear(now = new Date()): number {
  return Number(localToday(now).slice(0, 4));
}

/**
 * Tiempo que falta para graduarse, en años calendario. Devuelve null cuando el
 * estado hace que la cuenta no aplique.
 */
export function getGraduationCountdown(
  graduationYear: number,
  status: UniversityStudentStatus,
  currentYear = getCurrentYear(),
): string | null {
  if (status === "graduated" || status === "withdrew") return null;

  const years = graduationYear - currentYear;
  if (years === 0) return "Se gradúa este año";
  if (years === 1) return "Falta 1 año";
  if (years > 1) return `Faltan ${years} años`;
  return `Fecha superada hace ${-years} ${years === -1 ? "año" : "años"}`;
}
