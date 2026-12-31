import { z } from "zod";
import { optionalLongText } from "@/lib/long-text";

export const editFamilySchema = z.object({
  history: optionalLongText,
  id: z.string().uuid("ID inválido"),
  penpalCode: z
    .string()
    .length(4, "Usa 4 dígitos, por ejemplo 0001")
    .regex(/^\d{4}$/, "Usa solo números, por ejemplo 0001"),
  familyBiographyUrl: z
    .string()
    .url("Pega el enlace completo, por ejemplo https://ejemplo.com")
    .or(z.literal(""))
    .optional(),
  familyPhotoUrl: z
    .string()
    .url("Pega el enlace completo, por ejemplo https://ejemplo.com")
    .or(z.literal(""))
    .optional(),
});

export type EditFamilyFormData = z.infer<typeof editFamilySchema>;
