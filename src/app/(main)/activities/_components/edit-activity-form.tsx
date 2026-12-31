"use client";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldTitle,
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
import type { GroupOption } from "@/services/groups/get-groups-options";
import { Controller } from "react-hook-form";
import { useEditActivity } from "../_context/edit-activity-context";
import { useEditActivityForm } from "../_hooks/use-edit-activity-form";

interface EditActivityFormProps {
  groupsOptions: GroupOption[];
}

const INTERVAL_HINTS: Record<string, string> = {
  daily: "1 = cada día, 2 = cada 2 días",
  weekly: "1 = cada semana, 2 = cada 2 semanas",
  monthly: "1 = cada mes, 2 = cada 2 meses",
};

const FREQUENCY_OPTIONS = [
  { value: "daily", label: "Diario" },
  { value: "weekly", label: "Semanal" },
  { value: "monthly", label: "Mensual" },
];

const DAYS_OF_WEEK = [
  { value: "monday", label: "Lun" },
  { value: "tuesday", label: "Mar" },
  { value: "wednesday", label: "Mié" },
  { value: "thursday", label: "Jue" },
  { value: "friday", label: "Vie" },
  { value: "saturday", label: "Sáb" },
  { value: "sunday", label: "Dom" },
];

export function EditActivityForm({ groupsOptions }: EditActivityFormProps) {
  const { isOpen, closeEditDialog } = useEditActivity();
  const { form, onSubmit, loading } = useEditActivityForm();
  const isRecurring = form.watch("isRecurring");
  const intervalHint =
    INTERVAL_HINTS[form.watch("frequency") ?? ""] ?? INTERVAL_HINTS.weekly;
  const selectedGroups = form.watch("groupIds") || [];
  const selectedDays = form.watch("daysOfWeek") || [];

  const toggleGroup = (groupId: string) => {
    const current = form.getValues("groupIds") || [];
    if (current.includes(groupId)) {
      form.setValue(
        "groupIds",
        current.filter((id) => id !== groupId),
      );
    } else {
      form.setValue("groupIds", [...current, groupId]);
    }
  };

  const toggleDay = (day: string) => {
    const current = form.getValues("daysOfWeek") || [];
    if (current.includes(day)) {
      form.setValue(
        "daysOfWeek",
        current.filter((d) => d !== day),
      );
    } else {
      form.setValue("daysOfWeek", [...current, day]);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={closeEditDialog}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Editar actividad</DialogTitle>
          <DialogDescription>
            Modifica los datos de la actividad.
          </DialogDescription>
        </DialogHeader>

        <form
          id="form-edit-activity"
          onSubmit={form.handleSubmit(onSubmit)}
          noValidate
        >
          <FieldGroup>
            {/* Name */}
            <Controller
              name="name"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-edit-activity-name">
                    Nombre de la actividad
                  </FieldLabel>
                  <Input
                    {...field}
                    id="form-edit-activity-name"
                    aria-invalid={fieldState.invalid}
                    placeholder="Ej: Clase de música"
                    autoComplete="off"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            {/* Description */}
            <Controller
              name="description"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="form-edit-activity-description">
                    Descripción (opcional)
                  </FieldLabel>
                  <Textarea
                    {...field}
                    id="form-edit-activity-description"
                    aria-invalid={fieldState.invalid}
                    placeholder="Ej: Ensayo de canto y guitarra"
                    rows={3}
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            {/* Groups Selection with Checkboxes */}
            <Controller
              name="groupIds"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field
                  data-invalid={fieldState.invalid}
                  aria-labelledby="form-edit-activity-groups"
                >
                  <FieldTitle id="form-edit-activity-groups">
                    Grupos que participan
                  </FieldTitle>
                  <div className="grid grid-cols-2 gap-2 mt-2">
                    {groupsOptions.map((group, index) => (
                      <label
                        key={group.id}
                        className="flex items-center gap-2 cursor-pointer p-2 rounded border hover:bg-muted"
                      >
                        <Checkbox
                          ref={index === 0 ? field.ref : undefined}
                          aria-invalid={fieldState.invalid}
                          checked={selectedGroups.includes(group.id)}
                          onCheckedChange={() => toggleGroup(group.id)}
                        />
                        <span className="text-sm">
                          {group.name}{" "}
                          <span className="text-muted-foreground">
                            ({group.club_name})
                          </span>
                        </span>
                      </label>
                    ))}
                  </div>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            {/* Is Recurring Toggle */}
            <Controller
              name="isRecurring"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <div className="flex items-center gap-3">
                    <Checkbox
                      id="form-edit-activity-recurring"
                      ref={field.ref}
                      aria-invalid={fieldState.invalid}
                      aria-describedby="form-edit-activity-recurring-hint"
                      checked={field.value}
                      onCheckedChange={field.onChange}
                    />
                    <FieldLabel htmlFor="form-edit-activity-recurring">
                      Actividad recurrente
                    </FieldLabel>
                  </div>
                  <FieldDescription id="form-edit-activity-recurring-hint">
                    Activa esta opción si la actividad se repite en el tiempo
                  </FieldDescription>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            {/* Non-recurring fields */}
            {!isRecurring && (
              <>
                <Controller
                  name="singleDate"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor="form-edit-activity-single-date">
                        Fecha
                      </FieldLabel>
                      <Input
                        {...field}
                        type="date"
                        id="form-edit-activity-single-date"
                        aria-invalid={fieldState.invalid}
                      />
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />

                <div className="grid grid-cols-2 gap-4">
                  <Controller
                    name="singleStartTime"
                    control={form.control}
                    render={({ field, fieldState }) => (
                      <Field data-invalid={fieldState.invalid}>
                        <FieldLabel htmlFor="form-edit-activity-single-start-time">
                          Hora de inicio
                        </FieldLabel>
                        <Input
                          {...field}
                          type="time"
                          id="form-edit-activity-single-start-time"
                          aria-invalid={fieldState.invalid}
                        />
                        {fieldState.invalid && (
                          <FieldError errors={[fieldState.error]} />
                        )}
                      </Field>
                    )}
                  />

                  <Controller
                    name="singleEndTime"
                    control={form.control}
                    render={({ field, fieldState }) => (
                      <Field data-invalid={fieldState.invalid}>
                        <FieldLabel htmlFor="form-edit-activity-single-end-time">
                          Hora de fin
                        </FieldLabel>
                        <Input
                          {...field}
                          type="time"
                          id="form-edit-activity-single-end-time"
                          aria-invalid={fieldState.invalid}
                        />
                        {fieldState.invalid && (
                          <FieldError errors={[fieldState.error]} />
                        )}
                      </Field>
                    )}
                  />
                </div>
              </>
            )}

            {/* Recurring fields */}
            {isRecurring && (
              <>
                {/* Frequency */}
                <Controller
                  name="frequency"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor="form-edit-activity-frequency">
                        Frecuencia
                      </FieldLabel>
                      <Select
                        value={field.value}
                        onValueChange={field.onChange}
                      >
                        <SelectTrigger
                          id="form-edit-activity-frequency"
                          ref={field.ref}
                          onBlur={field.onBlur}
                          aria-invalid={fieldState.invalid}
                        >
                          <SelectValue placeholder="Selecciona frecuencia" />
                        </SelectTrigger>
                        <SelectContent>
                          {FREQUENCY_OPTIONS.map((option) => (
                            <SelectItem key={option.value} value={option.value}>
                              {option.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />

                {/* Interval */}
                <Controller
                  name="interval"
                  control={form.control}
                  render={({ field, fieldState }) => (
                    <Field data-invalid={fieldState.invalid}>
                      <FieldLabel htmlFor="form-edit-activity-interval">
                        Intervalo
                      </FieldLabel>
                      <Input
                        {...field}
                        type="number"
                        min={1}
                        id="form-edit-activity-interval"
                        aria-invalid={fieldState.invalid}
                        aria-describedby="form-edit-activity-interval-hint"
                      />
                      <FieldDescription id="form-edit-activity-interval-hint">
                        {intervalHint}
                      </FieldDescription>
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />

                {/* Days of Week with Checkboxes */}
                <Controller
                  name="daysOfWeek"
                  control={form.control}
                  render={({ fieldState }) => (
                    <Field
                      data-invalid={fieldState.invalid}
                      aria-labelledby="form-edit-activity-days"
                    >
                      <FieldTitle id="form-edit-activity-days">
                        Días de la semana
                      </FieldTitle>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {DAYS_OF_WEEK.map((day) => (
                          <label
                            key={day.value}
                            className="flex items-center gap-2 cursor-pointer p-2 rounded border hover:bg-muted min-w-[70px] justify-center"
                          >
                            <Checkbox
                              checked={selectedDays.includes(day.value)}
                              onCheckedChange={() => toggleDay(day.value)}
                            />
                            <span className="text-sm">{day.label}</span>
                          </label>
                        ))}
                      </div>
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />

                {/* Date range */}
                <div className="grid grid-cols-2 gap-4">
                  <Controller
                    name="startDate"
                    control={form.control}
                    render={({ field, fieldState }) => (
                      <Field data-invalid={fieldState.invalid}>
                        <FieldLabel htmlFor="form-edit-activity-start-date">
                          Fecha de inicio
                        </FieldLabel>
                        <Input
                          {...field}
                          type="date"
                          id="form-edit-activity-start-date"
                          aria-invalid={fieldState.invalid}
                        />
                        {fieldState.invalid && (
                          <FieldError errors={[fieldState.error]} />
                        )}
                      </Field>
                    )}
                  />

                  <Controller
                    name="endDate"
                    control={form.control}
                    render={({ field, fieldState }) => (
                      <Field data-invalid={fieldState.invalid}>
                        <FieldLabel htmlFor="form-edit-activity-end-date">
                          Fecha de fin
                        </FieldLabel>
                        <Input
                          {...field}
                          type="date"
                          id="form-edit-activity-end-date"
                          aria-invalid={fieldState.invalid}
                        />
                        {fieldState.invalid && (
                          <FieldError errors={[fieldState.error]} />
                        )}
                      </Field>
                    )}
                  />
                </div>

                {/* Time range */}
                <div className="grid grid-cols-2 gap-4">
                  <Controller
                    name="startTime"
                    control={form.control}
                    render={({ field, fieldState }) => (
                      <Field data-invalid={fieldState.invalid}>
                        <FieldLabel htmlFor="form-edit-activity-start-time">
                          Hora de inicio
                        </FieldLabel>
                        <Input
                          {...field}
                          type="time"
                          id="form-edit-activity-start-time"
                          aria-invalid={fieldState.invalid}
                        />
                        {fieldState.invalid && (
                          <FieldError errors={[fieldState.error]} />
                        )}
                      </Field>
                    )}
                  />

                  <Controller
                    name="endTime"
                    control={form.control}
                    render={({ field, fieldState }) => (
                      <Field data-invalid={fieldState.invalid}>
                        <FieldLabel htmlFor="form-edit-activity-end-time">
                          Hora de fin
                        </FieldLabel>
                        <Input
                          {...field}
                          type="time"
                          id="form-edit-activity-end-time"
                          aria-invalid={fieldState.invalid}
                        />
                        {fieldState.invalid && (
                          <FieldError errors={[fieldState.error]} />
                        )}
                      </Field>
                    )}
                  />
                </div>
              </>
            )}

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
