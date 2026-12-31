import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { saveWithToast } from "@/lib/save-with-toast";
import type { UniversityStudent } from "@/types/university-student";
import { createUniversityStudentAction } from "../_lib/create-university-student.action";
import { editUniversityStudentAction } from "../_lib/edit-university-student.action";
import {
  type UniversityStudentFormData,
  type UniversityStudentFormValues,
  universityStudentSchema,
} from "../_lib/university-student.schema";

export function useUniversityStudentForm(
  student: UniversityStudent | null,
  onSaved: () => void,
) {
  const form = useForm<
    UniversityStudentFormValues,
    unknown,
    UniversityStudentFormData
  >({
    resolver: zodResolver(universityStudentSchema),
    defaultValues: {
      code: student?.code ?? "",
      name: student?.name ?? "",
      penpalCode: student?.penpal_code ?? "",
      universityId: student?.university_id ?? "",
      career: student?.career ?? "",
      expectedGraduationYear: student?.expected_graduation_year ?? "",
      status: student?.status ?? "active",
      statusReason: student?.status_reason ?? "",
      photoUrl: student?.photo_url ?? "",
      comments: student?.comments ?? "",
      birthDate: student?.birth_date ?? "",
      phone: student?.phone ?? "",
      email: student?.email ?? "",
      supporter: student?.supporter ?? "",
      schoolReportUrl: student?.school_report_url ?? "",
      about: student?.about ?? "",
    },
  });

  async function onSubmit(data: UniversityStudentFormData) {
    const saved = await saveWithToast(
      () =>
        student
          ? editUniversityStudentAction({ ...data, id: student.id })
          : createUniversityStudentAction(data),
      {
        loading: "Guardando universitario…",
        success: student
          ? "Universitario actualizado"
          : "Universitario agregado",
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
