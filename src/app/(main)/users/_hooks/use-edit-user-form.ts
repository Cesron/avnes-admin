import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { saveWithToast } from "@/lib/save-with-toast";
import { useEditUser } from "../_context/edit-user-context";
import { editUserAction } from "../_lib/edit-user.action";
import {
  type EditUserFormData,
  editUserSchema,
} from "../_lib/edit-user.schema";

export function useEditUserForm() {
  const [loading, setLoading] = useState(false);
  const { userToEdit, closeEditDialog } = useEditUser();

  const form = useForm<EditUserFormData>({
    resolver: zodResolver(editUserSchema) as never,
    defaultValues: {
      id: "",
      name: "",
      role: undefined,
      mentorId: undefined,
    },
  });

  useEffect(() => {
    if (userToEdit) {
      form.reset({
        id: userToEdit.id,
        name: userToEdit.name,
        role: userToEdit.role ?? undefined,
        mentorId: userToEdit.mentor_id ?? undefined,
      });
    }
  }, [userToEdit, form]);

  async function onSubmit(data: EditUserFormData) {
    setLoading(true);
    const saved = await saveWithToast(() => editUserAction(data), {
      loading: "Guardando usuario…",
      success: "Usuario actualizado",
    });
    setLoading(false);
    if (!saved) return;

    closeEditDialog();
  }

  return { form, onSubmit, loading };
}
