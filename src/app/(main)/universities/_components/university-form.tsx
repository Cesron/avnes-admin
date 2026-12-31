"use client";

import { Controller } from "react-hook-form";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import type { University } from "@/types/university";
import { useUniversityForm } from "../_hooks/use-university-form";

export function UniversityForm({
  university,
  onSaved,
}: {
  university: University | null;
  onSaved: () => void;
}) {
  const { form, onSubmit, loading } = useUniversityForm(university, onSaved);

  return (
    <form onSubmit={onSubmit} noValidate>
      <FieldGroup>
        <Controller
          name="name"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="university-name">Nombre</FieldLabel>
              <Input
                {...field}
                id="university-name"
                aria-invalid={fieldState.invalid}
                placeholder="Ej: Universidad Don Bosco"
                autoComplete="off"
              />
              <FieldError errors={[fieldState.error]} />
            </Field>
          )}
        />
        <Controller
          name="acronym"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="university-acronym">
                Siglas o nombre corto
              </FieldLabel>
              <Input
                {...field}
                id="university-acronym"
                aria-invalid={fieldState.invalid}
                aria-describedby="university-acronym-hint"
                placeholder="Ej: UDB"
                autoComplete="off"
              />
              <FieldDescription id="university-acronym-hint">
                Identifica a la universidad en las fichas de los universitarios.
              </FieldDescription>
              <FieldError errors={[fieldState.error]} />
            </Field>
          )}
        />
        <Button type="submit" aria-disabled={loading}>
          {loading
            ? "Guardando..."
            : university
              ? "Guardar cambios"
              : "Agregar universidad"}
        </Button>
      </FieldGroup>
    </form>
  );
}
