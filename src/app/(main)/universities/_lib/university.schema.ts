import { z } from "zod";

export const universitySchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, "El nombre debe tener al menos 3 caracteres")
    .max(150, "El nombre no puede exceder los 150 caracteres"),
  acronym: z
    .string()
    .trim()
    .min(2, "Las siglas deben tener al menos 2 caracteres")
    .max(20, "Las siglas no pueden exceder los 20 caracteres"),
});

export const editUniversitySchema = universitySchema.extend({
  id: z.uuid("ID inválido"),
});

export type UniversityFormData = z.infer<typeof universitySchema>;
