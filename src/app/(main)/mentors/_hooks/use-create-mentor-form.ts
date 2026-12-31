import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { saveWithToast } from "@/lib/save-with-toast";
import { createMentorAction } from "../_lib/create-mentor.action";
import {
  type CreateMentorFormData,
  createMentorSchema,
} from "../_lib/create-mentor.schema";

export function useCreateMentorForm() {
  const [loading, setLoading] = useState(false);

  const form = useForm<CreateMentorFormData>({
    resolver: zodResolver(createMentorSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
    },
  });

  async function onSubmit(data: CreateMentorFormData) {
    setLoading(true);
    const saved = await saveWithToast(() => createMentorAction(data), {
      loading: "Guardando mentora…",
      success: "Mentora agregada",
    });
    setLoading(false);
    if (!saved) return;

    form.reset();
  }

  return { form, onSubmit, loading };
}
