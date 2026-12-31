"use client";

import type { ComponentProps } from "react";
import { type Control, Controller, useWatch } from "react-hook-form";
import { SearchableSelect } from "@/components/searchable-select";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import type { University } from "@/types/university";
import {
  REASON_LABELS,
  STATUS_LABELS,
  STATUS_REASONS,
  statusNeedsReason,
  UNIVERSITY_STUDENT_STATUSES,
  type UniversityStudent,
} from "@/types/university-student";
import { getGraduationCountdown } from "@/utils/graduation";
import { useUniversityStudentForm } from "../_hooks/use-university-student-form";
import type {
  UniversityStudentFormData,
  UniversityStudentFormValues,
} from "../_lib/university-student.schema";

function getPenpalHint(input: string, familyCodes: string[]): string {
  const digits = input.trim();
  if (!digits) return "Opcional. Enlaza la ficha con su familia.";
  if (!/^\d{1,4}$/.test(digits)) return "Usa hasta 4 dígitos.";
  const code = digits.padStart(4, "0");
  return familyCodes.includes(code)
    ? `Familia ${code} encontrada.`
    : `La familia ${code} aún no está registrada. Se enlazará al crearla.`;
}

export function UniversityStudentForm({
  student,
  universities,
  familyCodes,
  onSaved,
}: {
  student: UniversityStudent | null;
  universities: University[];
  familyCodes: string[];
  onSaved: () => void;
}) {
  const { form, onSubmit, loading } = useUniversityStudentForm(
    student,
    onSaved,
  );
  const [penpalCode, year, status] = useWatch({
    control: form.control,
    name: ["penpalCode", "expectedGraduationYear", "status"],
  });
  const countdown = /^2\d{3}$/.test(String(year))
    ? getGraduationCountdown(Number(year), status)
    : null;

  return (
    <form onSubmit={onSubmit} noValidate>
      <FieldGroup>
        <Controller
          name="name"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="student-name">Nombre completo</FieldLabel>
              <Input
                {...field}
                id="student-name"
                aria-invalid={fieldState.invalid}
                autoComplete="off"
              />
              <FieldError errors={[fieldState.error]} />
            </Field>
          )}
        />

        <div className="grid items-start gap-x-4 gap-y-7 sm:grid-cols-2">
          <Controller
            name="code"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="student-code">
                  Código universitario
                </FieldLabel>
                <Input
                  {...field}
                  id="student-code"
                  aria-invalid={fieldState.invalid}
                  placeholder="Ej: U2701"
                  maxLength={5}
                  autoCapitalize="characters"
                  autoComplete="off"
                />
                <FieldError errors={[fieldState.error]} />
              </Field>
            )}
          />
          <Controller
            name="penpalCode"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="student-penpal">Código Penpal</FieldLabel>
                <Input
                  {...field}
                  id="student-penpal"
                  aria-invalid={fieldState.invalid}
                  aria-describedby="student-penpal-hint"
                  placeholder="Ej: 0361"
                  inputMode="numeric"
                  maxLength={4}
                  autoComplete="off"
                />
                <FieldDescription id="student-penpal-hint" aria-live="polite">
                  {getPenpalHint(penpalCode, familyCodes)}
                </FieldDescription>
                <FieldError errors={[fieldState.error]} />
              </Field>
            )}
          />
        </div>

        <Controller
          name="universityId"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="student-university">Universidad</FieldLabel>
              <SearchableSelect
                id="student-university"
                ref={field.ref}
                onBlur={field.onBlur}
                value={field.value}
                onValueChange={field.onChange}
                aria-invalid={fieldState.invalid}
                disabled={universities.length === 0}
                placeholder="Selecciona una universidad"
                searchPlaceholder="Buscar por nombre o siglas..."
                options={universities.map((university) => ({
                  value: university.id,
                  label: `${university.name} (${university.acronym})`,
                }))}
              />
              {universities.length === 0 && (
                <FieldDescription>
                  Agrega primero una universidad al catálogo.
                </FieldDescription>
              )}
              <FieldError errors={[fieldState.error]} />
            </Field>
          )}
        />

        <Controller
          name="career"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="student-career">Carrera</FieldLabel>
              <Input
                {...field}
                id="student-career"
                aria-invalid={fieldState.invalid}
                autoComplete="off"
              />
              <FieldError errors={[fieldState.error]} />
            </Field>
          )}
        />

        <div className="grid items-start gap-x-4 gap-y-7 sm:grid-cols-2">
          <Controller
            name="expectedGraduationYear"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="student-year">
                  Año esperado de graduación
                </FieldLabel>
                <Input
                  {...field}
                  id="student-year"
                  aria-invalid={fieldState.invalid}
                  aria-describedby="student-year-hint"
                  className="tabular-nums"
                  inputMode="numeric"
                  maxLength={4}
                  autoComplete="off"
                />
                <FieldDescription
                  id="student-year-hint"
                  aria-live="polite"
                  className="empty:hidden"
                >
                  {countdown}
                </FieldDescription>
                <FieldError errors={[fieldState.error]} />
              </Field>
            )}
          />
          <Controller
            name="status"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="student-status">Estado</FieldLabel>
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger
                    id="student-status"
                    ref={field.ref}
                    onBlur={field.onBlur}
                    aria-invalid={fieldState.invalid}
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {UNIVERSITY_STUDENT_STATUSES.map((value) => (
                      <SelectItem key={value} value={value}>
                        {STATUS_LABELS[value]}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FieldError errors={[fieldState.error]} />
              </Field>
            )}
          />
        </div>

        {statusNeedsReason(status) && (
          <Controller
            name="statusReason"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="student-reason">
                  Motivo del estado
                </FieldLabel>
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger
                    id="student-reason"
                    ref={field.ref}
                    onBlur={field.onBlur}
                    aria-invalid={fieldState.invalid}
                  >
                    <SelectValue placeholder="Selecciona un motivo" />
                  </SelectTrigger>
                  <SelectContent>
                    {STATUS_REASONS.map((value) => (
                      <SelectItem key={value} value={value}>
                        {REASON_LABELS[value]}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FieldError errors={[fieldState.error]} />
              </Field>
            )}
          />
        )}

        <div className="grid items-start gap-x-4 gap-y-7 sm:grid-cols-2">
          <TextField
            control={form.control}
            name="birthDate"
            id="student-birth-date"
            label="Fecha de nacimiento (opcional)"
            type="date"
          />
          <TextField
            control={form.control}
            name="phone"
            id="student-phone"
            label="Teléfono (opcional)"
            type="tel"
            placeholder="Ej: 70001234"
            className="tabular-nums"
          />
        </div>

        <TextField
          control={form.control}
          name="email"
          id="student-email"
          label="Correo electrónico (opcional)"
          type="email"
        />

        <TextField
          control={form.control}
          name="supporter"
          id="student-supporter"
          label="Donante (opcional)"
        />

        <Controller
          name="photoUrl"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="student-photo">
                Enlace de la foto (opcional)
              </FieldLabel>
              <Input
                {...field}
                id="student-photo"
                type="url"
                aria-invalid={fieldState.invalid}
                aria-describedby="student-photo-hint"
                placeholder="https://drive.google.com/file/d/..."
                autoComplete="off"
              />
              <FieldDescription id="student-photo-hint">
                En Drive, compártela con «Cualquier persona con el enlace» para
                que se vea aquí.
              </FieldDescription>
              <FieldError errors={[fieldState.error]} />
            </Field>
          )}
        />

        <TextField
          control={form.control}
          name="schoolReportUrl"
          id="student-report"
          label="Enlace del reporte de notas (opcional)"
          type="url"
          placeholder="https://drive.google.com/..."
        />

        <Controller
          name="about"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="student-about">
                Sobre sus estudios (opcional)
              </FieldLabel>
              <Textarea
                {...field}
                id="student-about"
                rows={5}
                className="field-sizing-fixed resize-y"
                aria-invalid={fieldState.invalid}
                aria-describedby="student-about-hint"
              />
              <FieldDescription id="student-about-hint">
                Qué estudia y por qué, sus planes y dónde sirve en la iglesia.
              </FieldDescription>
              <FieldError errors={[fieldState.error]} />
            </Field>
          )}
        />

        <Controller
          name="comments"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="student-comments">
                Comentarios (opcional)
              </FieldLabel>
              <Textarea
                {...field}
                id="student-comments"
                rows={5}
                className="field-sizing-fixed resize-y"
                aria-invalid={fieldState.invalid}
              />
              <FieldError errors={[fieldState.error]} />
            </Field>
          )}
        />

        <Button type="submit" aria-disabled={loading}>
          {loading
            ? "Guardando..."
            : student
              ? "Guardar cambios"
              : "Agregar universitario"}
        </Button>
      </FieldGroup>
    </form>
  );
}

function TextField({
  control,
  name,
  id,
  label,
  ...props
}: {
  control: Control<
    UniversityStudentFormValues,
    unknown,
    UniversityStudentFormData
  >;
  name: "birthDate" | "phone" | "email" | "supporter" | "schoolReportUrl";
  id: string;
  label: string;
} & Pick<ComponentProps<"input">, "type" | "placeholder" | "className">) {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <Field data-invalid={fieldState.invalid}>
          <FieldLabel htmlFor={id}>{label}</FieldLabel>
          <Input
            {...props}
            {...field}
            id={id}
            aria-invalid={fieldState.invalid}
            autoComplete="off"
          />
          <FieldError errors={[fieldState.error]} />
        </Field>
      )}
    />
  );
}
