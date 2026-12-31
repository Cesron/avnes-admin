import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { saveWithToast } from "@/lib/save-with-toast";
import { createClubAction } from "../_lib/create-club.action";
import {
  CreateClubFormData,
  createClubSchema,
} from "../_lib/create-club.schema";

export function useCreateClubForm() {
  const [loading, setLoading] = useState(false);

  const form = useForm<CreateClubFormData>({
    resolver: zodResolver(createClubSchema),
    defaultValues: {
      name: "",
    },
  });

  async function onSubmit(data: CreateClubFormData) {
    setLoading(true);
    const saved = await saveWithToast(() => createClubAction(data), {
      loading: "Guardando club…",
      success: "Club agregado",
    });
    setLoading(false);
    if (!saved) return;

    form.reset();
  }

  return { form, onSubmit, loading };
}
