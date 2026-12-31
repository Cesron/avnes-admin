import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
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
    const toastId = toast.loading("Guardando universidad...");

    try {
      const result = university
        ? await editUniversityAction({ ...data, id: university.id })
        : await createUniversityAction(data);

      if (!result?.data) {
        toast.error(
          result?.serverError ?? "Revisa los datos e inténtalo de nuevo.",
          { id: toastId },
        );
        return;
      }

      toast.success(
        university ? "Universidad actualizada" : "Universidad agregada",
        { id: toastId },
      );
      onSaved();
    } catch {
      toast.error("No se pudieron guardar los cambios. Inténtalo de nuevo.", {
        id: toastId,
      });
    }
  }

  return {
    form,
    onSubmit: form.handleSubmit(onSubmit),
    loading: form.formState.isSubmitting,
  };
}
