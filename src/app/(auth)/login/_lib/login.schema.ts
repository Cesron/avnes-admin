import { z } from "zod";

export const loginSchema = z.object({
  email: z.email("Escribe un correo válido, por ejemplo nombre@ejemplo.com"),
  password: z.string().min(1, "Escribe tu contraseña"),
  rememberMe: z.boolean(),
});

export type LoginFormData = z.infer<typeof loginSchema>;
