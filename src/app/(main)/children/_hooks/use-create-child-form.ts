import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { saveWithToast } from "@/lib/save-with-toast";
import { createChildAction } from "../_lib/create-child.action";
import {
  type CreateChildFormData,
  createChildSchema,
} from "../_lib/create-child.schema";

export function useCreateChildForm() {
  const [loading, setLoading] = useState(false);

  const form = useForm<CreateChildFormData>({
    resolver: zodResolver(createChildSchema),
    defaultValues: {
      familyId: "",
      name: "",
      gender: "",
      birthDate: "",
      pamphletUrl: "",
      childPhotoUrl: "",
      notes: "",
    },
  });

  async function onSubmit(data: CreateChildFormData) {
    setLoading(true);
    const saved = await saveWithToast(() => createChildAction(data), {
      loading: "Guardando ficha…",
      success: "Ficha agregada",
    });
    setLoading(false);
    if (!saved) return;

    form.reset();
  }

  return { form, onSubmit, loading };
}
