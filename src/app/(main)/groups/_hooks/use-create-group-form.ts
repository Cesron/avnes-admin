import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { saveWithToast } from "@/lib/save-with-toast";
import { createGroupAction } from "../_lib/create-group.action";
import {
  createGroupSchema,
  CreateGroupFormInput,
} from "../_lib/create-group.schema";

export function useCreateGroupForm() {
  const [loading, setLoading] = useState(false);

  const form = useForm<CreateGroupFormInput>({
    resolver: zodResolver(createGroupSchema) as any,
    defaultValues: {
      name: "",
      clubId: "",
      mentorId: "",
    },
  });

  async function onSubmit(data: CreateGroupFormInput) {
    setLoading(true);
    const saved = await saveWithToast(() => createGroupAction(data), {
      loading: "Guardando grupo…",
      success: "Grupo agregado",
    });
    setLoading(false);
    if (!saved) return;

    form.reset();
  }

  return { form, onSubmit, loading };
}
