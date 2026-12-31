/**
 * Devuelve el primer nombre de un nombre completo. Se considera "primer
 * nombre" la primera palabra antes del primer espacio. Si no hay un
 * primer nombre identificable, devuelve string vacío.
 *
 * @example
 * getFirstName("Juan Carlos Pérez López") // "Juan"
 * getFirstName("Ana María Gómez Rivas") // "Ana"
 * getFirstName("")                               // ""
 */
export function getFirstName(fullName: string | null | undefined): string {
  if (!fullName) return "";
  const first = fullName.trim().split(/\s+/)[0];
  return first ?? "";
}

/**
 * Devuelve la primera letra del primer nombre en mayúsculas.
 * Útil para los avatares de los chips de niños.
 *
 * @example
 * getFirstInitial("Juan") // "J"
 * getFirstInitial("ana") // "A"
 */
export function getFirstInitial(fullName: string | null | undefined): string {
  const first = getFirstName(fullName);
  return first[0]?.toUpperCase() ?? "";
}

/**
 * Extrae los apellidos (últimas 2 palabras) de un nombre completo.
 *
 * En la convención hispanohablante, el formato habitual es
 * `Nombre1 Nombre2 Apellido1 Apellido2` (4 partes). Esta función toma
 * las últimas 2 palabras como apellidos, lo que cubre el caso común.
 *
 * Casos borde manejados:
 * - 1 parte  → esa parte (sin nombres, solo apellido único).
 * - 2 partes → la última (1 nombre + 1 apellido).
 * - 3 partes → las 2 últimas (cubre 1+2 o 2+1, mejor esfuerzo).
 * - 4+ partes → las 2 últimas.
 *
 * @example
 * extractSurnames("Juan Carlos Pérez López") // "Pérez López"
 * extractSurnames("Ana María Gómez Rivas") // "Gómez Rivas"
 * extractSurnames("Maria Lopez")                    // "Lopez"
 */
export function extractSurnames(fullName: string | null | undefined): string {
  if (!fullName) return "";
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "";
  if (parts.length === 1) return parts[0] ?? "";
  if (parts.length === 2) return parts[1] ?? "";
  return parts.slice(-2).join(" ");
}

/**
 * Devuelve las iniciales (primera letra de cada apellido) en mayúsculas.
 *
 * @example
 * getSurnameInitials("Pérez López") // "PL"
 * getSurnameInitials("Lopez")          // "L"
 * getSurnameInitials("")               // ""
 */
export function getSurnameInitials(
  surnames: string | null | undefined,
): string {
  if (!surnames) return "";
  return surnames
    .trim()
    .split(/\s+/)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

/**
 * Convierte una URL de Google Drive (`/file/d/{id}/view`) en una URL
 * de imagen directa servida por `lh3.googleusercontent.com`.
 *
 * Esta URL es la que se puede usar como `src` de un `<img>` directamente
 * sin necesidad de autenticación cuando el archivo de Drive es público.
 *
 * Acepta los formatos:
 * - https://drive.google.com/file/d/{id}/view
 * - https://drive.google.com/file/d/{id}/view?usp=sharing
 * - https://drive.google.com/open?id={id}
 * - https://drive.google.com/uc?id={id}&export=download
 *
 * Si la URL no encaja en ningún patrón conocido, la devuelve tal cual
 * para no romper URLs externas válidas.
 */
export function convertGoogleDriveImageUrl(
  url: string | null | undefined,
): string | null {
  if (!url?.trim()) return null;
  try {
    const parsed = new URL(url.trim());
    if (!["https:", "http:"].includes(parsed.protocol)) return null;
    if (parsed.hostname === "drive.google.com") {
      const fileId =
        parsed.pathname.match(/^\/file\/d\/([\w-]+)(?:\/|$)/)?.[1] ??
        parsed.searchParams.get("id");
      return fileId && /^[\w-]+$/.test(fileId)
        ? `https://lh3.googleusercontent.com/d/${fileId}`
        : null;
    }
    return parsed.href;
  } catch {
    return null;
  }
}
