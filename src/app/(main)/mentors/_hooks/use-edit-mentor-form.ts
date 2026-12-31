import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { saveWithToast } from "@/lib/save-with-toast";
import { useEditMentor } from "../_context/edit-mentor-context";
import { editMentorAction } from "../_lib/edit-mentor.action";
import {
  type EditMentorFormData,
  editMentorSchema,
} from "../_lib/edit-mentor.schema";

export function useEditMentorForm() {
  const [loading, setLoading] = useState(false);
  const { mentorToEdit, closeEditDialog } = useEditMentor();

  const form = useForm<EditMentorFormData>({
    resolver: zodResolver(editMentorSchema),
    defaultValues: {
      id: "",
      name: "",
      phone: "",
      email: "",
    },
  });

  // Actualizar el formulario cuando cambie el mentor a editar
  useEffect(() => {
    if (mentorToEdit) {
      form.reset({
        id: mentorToEdit.id,
        name: mentorToEdit.name,
        phone: mentorToEdit.phone || "",
        email: mentorToEdit.email || "",
      });
    }
  }, [mentorToEdit, form]);

  async function onSubmit(data: EditMentorFormData) {
    setLoading(true);
    const saved = await saveWithToast(() => editMentorAction(data), {
      loading: "Guardando mentora…",
      success: "Mentora actualizada",
    });
    setLoading(false);
    if (!saved) return;

    closeEditDialog();
  }

  return { form, onSubmit, loading };
}
