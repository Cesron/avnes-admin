import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { saveWithToast } from "@/lib/save-with-toast";
import { useEditGroup } from "../_context/edit-group-context";
import { editGroupAction } from "../_lib/edit-group.action";
import { EditGroupFormData, editGroupSchema } from "../_lib/edit-group.schema";

export function useEditGroupForm() {
  const [loading, setLoading] = useState(false);
  const { groupToEdit, closeEditDialog } = useEditGroup();

  const form = useForm<EditGroupFormData>({
    resolver: zodResolver(editGroupSchema),
    defaultValues: {
      id: "",
      name: "",
      clubId: "",
      mentorId: "",
    },
  });

  // Actualizar el formulario cuando cambie el grupo a editar
  useEffect(() => {
    if (groupToEdit) {
      form.reset({
        id: groupToEdit.id,
        name: groupToEdit.name,
        clubId: groupToEdit.club_id,
        mentorId: groupToEdit.mentor_id,
      });
    }
  }, [groupToEdit, form]);

  async function onSubmit(data: EditGroupFormData) {
    setLoading(true);
    const saved = await saveWithToast(() => editGroupAction(data), {
      loading: "Guardando grupo…",
      success: "Grupo actualizado",
    });
    setLoading(false);
    if (!saved) return;

    closeEditDialog();
  }

  return { form, onSubmit, loading };
}
