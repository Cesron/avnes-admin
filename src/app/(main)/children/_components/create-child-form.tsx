"use client";

import { Controller } from "react-hook-form";
import { SearchableSelect } from "@/components/searchable-select";
import { Button } from "@/components/ui/button";
import {
  Field,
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
import type { FamilyOption } from "@/services/families/get-families-options";
import { useCreateChildForm } from "../_hooks/use-create-child-form";

interface CreateChildFormProps {
  familiesOptions: FamilyOption[];
}

export function CreateChildForm({ familiesOptions }: CreateChildFormProps) {
  const { form, onSubmit, loading } = useCreateChildForm();

  return (
    <form
      id="form-create-child"
      onSubmit={form.handleSubmit(onSubmit)}
      noValidate
    >
      <FieldGroup>
        <Controller
          name="familyId"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="form-create-child-family">
                Familia (opcional)
              </FieldLabel>
              <SearchableSelect
                id="form-create-child-family"
                ref={field.ref}
                onBlur={field.onBlur}
                value={field.value}
                onValueChange={field.onChange}
                aria-invalid={fieldState.invalid}
                placeholder="Selecciona una familia"
                searchPlaceholder="Buscar familia por código..."
                options={familiesOptions.map((family) => ({
                  value: family.id,
                  label: family.penpal_code,
                }))}
              />

              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Controller
          name="name"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="form-create-child-name">
                Nombre completo
              </FieldLabel>
              <Input
                {...field}
                id="form-create-child-name"
                aria-invalid={fieldState.invalid}
                placeholder="Ej: Juan Pérez"
                autoComplete="off"
              />

              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Controller
          name="gender"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="form-create-child-gender">Sexo</FieldLabel>
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger
                  id="form-create-child-gender"
                  ref={field.ref}
                  onBlur={field.onBlur}
                  aria-invalid={fieldState.invalid}
                >
                  <SelectValue placeholder="Selecciona el sexo" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="M">Masculino</SelectItem>
                  <SelectItem value="F">Femenino</SelectItem>
                </SelectContent>
              </Select>

              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Controller
          name="birthDate"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="form-create-child-birth-date">
                Fecha de nacimiento
              </FieldLabel>
              <Input
                {...field}
                type="date"
                id="form-create-child-birth-date"
                aria-invalid={fieldState.invalid}
              />

              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Controller
          name="childPhotoUrl"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="form-create-child-photo-url">
                URL de la foto individual (opcional)
              </FieldLabel>
              <Input
                {...field}
                id="form-create-child-photo-url"
                aria-invalid={fieldState.invalid}
                placeholder="https://ejemplo.com/foto.jpg"
                autoComplete="off"
              />

              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Controller
          name="pamphletUrl"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="form-create-child-pamphlet-url">
                URL del panfleto (opcional)
              </FieldLabel>
              <Input
                {...field}
                id="form-create-child-pamphlet-url"
                aria-invalid={fieldState.invalid}
                placeholder="https://ejemplo.com/panfleto.pdf"
                autoComplete="off"
              />

              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Controller
          name="notes"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="form-create-child-notes">
                Notas y comentarios (opcional)
              </FieldLabel>
              <Textarea
                {...field}
                id="form-create-child-notes"
                rows={6}
                className="field-sizing-fixed resize-y"
                aria-invalid={fieldState.invalid}
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Field>
          <Button type="submit" aria-disabled={loading}>
            {loading ? "Guardando..." : "Agregar niño o niña"}
          </Button>
        </Field>
      </FieldGroup>
    </form>
  );
}
