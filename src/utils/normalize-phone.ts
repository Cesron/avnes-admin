/**
 * Deja un teléfono de El Salvador en sus 8 dígitos, sin código de país,
 * espacios ni guiones. Los valores que no encajan se devuelven solo con dígitos
 * para que la validación los rechace.
 *
 * @example
 * normalizePhone("+503 7000 1234") // "70001234"
 */
export function normalizePhone(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  return digits.length > 8 ? digits.replace(/^(00)?503(?=\d{8}$)/, "") : digits;
}
