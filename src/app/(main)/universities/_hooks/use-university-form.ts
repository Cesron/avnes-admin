import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { saveWithToast } from "@/lib/save-with-toast";
import type { University } from "@/types/university";
import { createUniversityAction } from "../_lib/create-university.action";
import { editUniversityAction } from "../_lib/edit-university.action";
import {
  type UniversityFormData,
  universitySchema,
} from "../_lib/university.schema";

export function useUniversityForm(
  university: University | null,
  onSaved: () => void,
) {
  const form = useForm<UniversityFormData>({
    resolver: zodResolver(universitySchema),
    defaultValues: {
      name: university?.name ?? "",
      acronym: university?.acronym ?? "",
    },
  });

  async function onSubmit(data: UniversityFormData) {
    const saved = await saveWithToast(
      () =>
        university
          ? editUniversityAction({ ...data, id: university.id })
          : createUniversityAction(data),
      {
        loading: "Guardando universidad…",
        success: university
          ? "Universidad actualizada"
          : "Universidad agregada",
      },
    );
    if (saved) onSaved();
  }

  return {
    form,
    onSubmit: form.handleSubmit(onSubmit),
    loading: form.formState.isSubmitting,
  };
}
