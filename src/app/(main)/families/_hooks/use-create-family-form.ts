import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { saveWithToast } from "@/lib/save-with-toast";
import { createFamilyAction } from "../_lib/create-family.action";
import {
  type CreateFamilyFormData,
  createFamilySchema,
} from "../_lib/create-family.schema";

type UseCreateFamilyFormProps = {
  suggestedPenpalCode: string;
};

export function useCreateFamilyForm({
  suggestedPenpalCode,
}: UseCreateFamilyFormProps) {
  const [loading, setLoading] = useState(false);

  const form = useForm<CreateFamilyFormData>({
    resolver: zodResolver(createFamilySchema),
    defaultValues: {
      penpalCode: suggestedPenpalCode,
      familyBiographyUrl: "",
      familyPhotoUrl: "",
      history: "",
    },
  });

  async function onSubmit(data: CreateFamilyFormData) {
    setLoading(true);
    const saved = await saveWithToast(() => createFamilyAction(data), {
      loading: "Guardando familia…",
      success: "Familia agregada",
    });
    setLoading(false);
    if (!saved) return;

    form.reset({
      penpalCode: suggestedPenpalCode,
      familyBiographyUrl: "",
      familyPhotoUrl: "",
      history: "",
    });
  }

  return { form, onSubmit, loading };
}
