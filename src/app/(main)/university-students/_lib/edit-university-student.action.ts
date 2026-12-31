"use server";

import { revalidatePath } from "next/cache";
import { authorize } from "@/lib/auth-utils";
import { actionClient } from "@/lib/safe-action";
import { updateUniversityStudent } from "@/services/university-students/save-university-student";
import { editUniversityStudentSchema } from "./university-student.schema";

export const editUniversityStudentAction = actionClient
  .inputSchema(editUniversityStudentSchema)
  .action(async ({ parsedInput: { id, ...input } }) => {
    await authorize("/university-students");
    const student = await updateUniversityStudent(id, input);
    revalidatePath("/university-students", "layout");
    revalidatePath("/universities");
    revalidatePath("/families/[familyId]", "page");
    return student;
  });
