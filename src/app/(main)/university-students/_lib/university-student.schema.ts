import { z } from "zod";
import { localToday } from "@/lib/dashboard-week";
import {
  STATUS_REASONS,
  statusNeedsReason,
  UNIVERSITY_STUDENT_STATUSES,
} from "@/types/university-student";
import { convertGoogleDriveImageUrl } from "@/utils/family-helpers";
import { normalizePhone } from "@/utils/normalize-phone";

const statusFields = z.object({
  status: z.enum(UNIVERSITY_STUDENT_STATUSES, "Selecciona un estado"),
  statusReason: z
    .enum(STATUS_REASONS, "Selecciona un motivo")
    .or(z.literal("")),
});

const longText = z
  .string()
  .trim()
  .max(10_000, "Escribe un máximo de 10,000 caracteres");

const YEAR_ERROR = "Ingresa un año entre 2000 y 2100";

export const universityStudentSchema = z
  .object({
    ...statusFields.shape,
    code: z
      .string()
      .trim()
      .toUpperCase()
      .regex(/^U\d{4}$/, "Usa la letra U y 4 dígitos, por ejemplo U2701"),
    name: z
      .string()
      .trim()
      .min(3, "El nombre debe tener al menos 3 caracteres")
      .max(100, "El nombre no puede exceder los 100 caracteres"),
    penpalCode: z
      .string()
      .trim()
      .regex(/^\d{0,4}$/, "El código Penpal tiene hasta 4 dígitos")
      .transform((code) => (code ? code.padStart(4, "0") : "")),
    universityId: z.uuid("Selecciona una universidad"),
    career: z
      .string()
      .trim()
      .min(3, "La carrera debe tener al menos 3 caracteres")
      .max(150, "La carrera no puede exceder los 150 caracteres"),
    expectedGraduationYear: z.coerce
      .number<string | number>(YEAR_ERROR)
      .int(YEAR_ERROR)
      .min(2000, YEAR_ERROR)
      .max(2100, YEAR_ERROR),
    photoUrl: z
      .string()
      .trim()
      .max(2048, "El enlace es demasiado largo")
      .refine(
        (url) => !url || convertGoogleDriveImageUrl(url) !== null,
        "Pega el enlace de un archivo de Drive o de una imagen, no de una carpeta",
      ),
    comments: longText,
    birthDate: z.iso
      .date("Ingresa una fecha válida")
      .refine((date) => date <= localToday(), "La fecha no puede ser futura")
      .or(z.literal("")),
    phone: z
      .string()
      .transform(normalizePhone)
      .refine(
        (phone) => !phone || /^[267]\d{7}$/.test(phone),
        "Ingresa los 8 dígitos del teléfono",
      ),
    email: z
      .string()
      .trim()
      .toLowerCase()
      .max(254, "El correo es demasiado largo")
      .pipe(z.email("Ingresa un correo válido").or(z.literal(""))),
    supporter: z
      .string()
      .trim()
      .max(150, "El donante no puede exceder los 150 caracteres"),
    schoolReportUrl: z
      .string()
      .trim()
      .max(2048, "El enlace es demasiado largo")
      .pipe(
        z
          .url({ protocol: /^https?$/, error: "Pega un enlace válido" })
          .or(z.literal("")),
      ),
    about: longText,
  })
  .refine((data) => !statusNeedsReason(data.status) || data.statusReason, {
    path: ["statusReason"],
    message: "Selecciona un motivo",
    // Show this error together with those of the other fields.
    when: ({ value }) => statusFields.safeParse(value).success,
  });

export const editUniversityStudentSchema = universityStudentSchema.safeExtend({
  id: z.uuid("ID inválido"),
});

export type UniversityStudentFormValues = z.input<
  typeof universityStudentSchema
>;
export type UniversityStudentFormData = z.output<
  typeof universityStudentSchema
>;
