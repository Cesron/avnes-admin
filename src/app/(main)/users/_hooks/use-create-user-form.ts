import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { saveWithToast } from "@/lib/save-with-toast";
import { createUserAction } from "../_lib/create-user.action";
import {
  type CreateUserFormData,
  createUserSchema,
} from "../_lib/create-user.schema";

export function useCreateUserForm(onSuccess?: () => void) {
  const [loading, setLoading] = useState(false);

  const form = useForm<CreateUserFormData>({
    resolver: zodResolver(createUserSchema) as never,
    defaultValues: {
      name: "",
      email: "",
      password: "",
      role: undefined,
      mentorId: undefined,
    },
  });

  async function onSubmit(data: CreateUserFormData) {
    setLoading(true);
    const saved = await saveWithToast(() => createUserAction(data), {
      loading: "Guardando usuario…",
      success: "Usuario agregado",
    });
    setLoading(false);
    if (!saved) return;

    form.reset();
    onSuccess?.();
  }

  return { form, onSubmit, loading };
}
