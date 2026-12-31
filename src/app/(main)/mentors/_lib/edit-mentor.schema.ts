import { z } from "zod";

export const editMentorSchema = z.object({
  id: z.string().min(1, "ID inválido"),
  name: z
    .string()
    .min(3, "El nombre debe tener al menos 3 caracteres")
    .max(100, "El nombre no puede exceder los 100 caracteres")
    .trim(),
  phone: z
    .string()
    .max(20, "El teléfono no puede exceder los 20 caracteres")
    .trim()
    .optional()
    .or(z.literal("")),
  email: z
    .string()
    .max(100, "El correo no puede exceder los 100 caracteres")
    .email("Escribe un correo válido, por ejemplo nombre@ejemplo.com")
    .trim()
    .optional()
    .or(z.literal("")),
});

export type EditMentorFormData = z.infer<typeof editMentorSchema>;
