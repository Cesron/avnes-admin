import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { saveWithToast } from "@/lib/save-with-toast";
import { useEditChild } from "../_context/edit-child-context";
import { editChildAction } from "../_lib/edit-child.action";
import {
  type EditChildFormData,
  editChildSchema,
} from "../_lib/edit-child.schema";

export function useEditChildForm() {
  const [loading, setLoading] = useState(false);
  const { childToEdit, closeEditDialog } = useEditChild();

  const form = useForm<EditChildFormData>({
    resolver: zodResolver(editChildSchema),
    defaultValues: {
      id: "",
      familyId: "",
      groupId: undefined,
      previousGroupId: null,
      name: "",
      gender: "",
      birthDate: "",
      pamphletUrl: "",
      childPhotoUrl: "",
      notes: "",
    },
  });

  // Actualizar el formulario cuando cambie el niño a editar
  useEffect(() => {
    if (childToEdit) {
      form.reset({
        id: childToEdit.id,
        familyId: childToEdit.family_id || "",
        groupId: childToEdit.group_id ?? undefined,
        previousGroupId: childToEdit.group_id,
        name: childToEdit.name,
        gender: childToEdit.gender,
        birthDate: childToEdit.birth_date ?? "",
        pamphletUrl: childToEdit.pamphlet_url || "",
        childPhotoUrl: childToEdit.child_photo_url || "",
        notes: childToEdit.notes ?? "",
      });
    }
  }, [childToEdit, form]);

  async function onSubmit(data: EditChildFormData) {
    setLoading(true);
    const saved = await saveWithToast(
      () =>
        editChildAction({
          ...data,
          notes: form.getFieldState("notes").isDirty ? data.notes : undefined,
        }),
      { loading: "Guardando ficha…", success: "Ficha actualizada" },
    );
    setLoading(false);
    if (saved) closeEditDialog();
  }

  return { form, onSubmit, loading };
}
