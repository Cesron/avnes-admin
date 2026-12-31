import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { saveWithToast } from "@/lib/save-with-toast";
import { createActivityAction } from "../_lib/create-activity.action";
import {
  type CreateActivityFormData,
  createActivitySchema,
} from "../_lib/create-activity.schema";

export function useCreateActivityForm() {
  const [loading, setLoading] = useState(false);

  const form = useForm<CreateActivityFormData>({
    resolver: zodResolver(createActivitySchema) as never,
    defaultValues: {
      name: "",
      description: "",
      groupIds: [],
      isRecurring: false,
      singleDate: "",
      singleStartTime: "",
      singleEndTime: "",
      frequency: "weekly",
      interval: 1,
      daysOfWeek: [],
      startDate: "",
      endDate: "",
      startTime: "",
      endTime: "",
    },
  });

  async function onSubmit(data: CreateActivityFormData) {
    setLoading(true);
    const saved = await saveWithToast(() => createActivityAction(data), {
      loading: "Guardando actividad…",
      success: "Actividad agregada",
    });
    setLoading(false);
    if (!saved) return;

    form.reset();
  }

  return { form, onSubmit, loading };
}
