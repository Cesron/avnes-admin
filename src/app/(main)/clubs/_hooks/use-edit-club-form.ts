import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { saveWithToast } from "@/lib/save-with-toast";
import { useEditClub } from "../_context/edit-club-context";
import { editClubAction } from "../_lib/edit-club.action";
import { EditClubFormData, editClubSchema } from "../_lib/edit-club.schema";

export function useEditClubForm() {
  const [loading, setLoading] = useState(false);
  const { clubToEdit, closeEditDialog } = useEditClub();

  const form = useForm<EditClubFormData>({
    resolver: zodResolver(editClubSchema),
    defaultValues: {
      id: "",
      name: "",
    },
  });

  // Actualizar el formulario cuando cambie el club a editar
  useEffect(() => {
    if (clubToEdit) {
      form.reset({
        id: clubToEdit.id,
        name: clubToEdit.name,
      });
    }
  }, [clubToEdit, form]);

  async function onSubmit(data: EditClubFormData) {
    setLoading(true);
    const saved = await saveWithToast(() => editClubAction(data), {
      loading: "Guardando club…",
      success: "Club actualizado",
    });
    setLoading(false);
    if (!saved) return;

    closeEditDialog();
  }

  return { form, onSubmit, loading };
}
