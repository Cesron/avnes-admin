"use client";

import { Controller } from "react-hook-form";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useEditMentor } from "../_context/edit-mentor-context";
import { useEditMentorForm } from "../_hooks/use-edit-mentor-form";

export function EditMentorForm() {
  const { isOpen, closeEditDialog } = useEditMentor();
  const { form, onSubmit, loading } = useEditMentorForm();

  return (
    <Dialog open={isOpen} onOpenChange={closeEditDialog}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Editar mentora</DialogTitle>
          <DialogDescription>
            Modifica los datos de la mentora.
          </DialogDescription>
        </DialogHeader>

        <form
          id="form-edit-mentor"
          onSubmit={form.handleSubmit(onSubmit)}
          noValidate
        >
          <FieldGroup>
            <Controller
              name="name"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-edit-mentor-name">
                    Nombre completo
                  </FieldLabel>
                  <Input
                    {...field}
                    id="form-edit-mentor-name"
                    aria-invalid={fieldState.invalid}
                    placeholder="Ej: Ana Pérez"
                    autoComplete="off"
                  />

                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Controller
              name="phone"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-edit-mentor-phone">
                    Teléfono (opcional)
                  </FieldLabel>
                  <Input
                    {...field}
                    type="tel"
                    id="form-edit-mentor-phone"
                    aria-invalid={fieldState.invalid}
                    placeholder="Ej: +503 7000-1234"
                    autoComplete="off"
                  />

                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Controller
              name="email"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-edit-mentor-email">
                    Correo electrónico (opcional)
                  </FieldLabel>
                  <Input
                    {...field}
                    type="email"
                    id="form-edit-mentor-email"
                    aria-invalid={fieldState.invalid}
                    placeholder="Ej: mentora@ejemplo.com"
                    autoComplete="off"
                  />

                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Field>
              <Button type="submit" aria-disabled={loading}>
                {loading ? "Guardando..." : "Guardar cambios"}
              </Button>
            </Field>
          </FieldGroup>
        </form>
      </DialogContent>
    </Dialog>
  );
}
