"use server";

import { revalidatePath } from "next/cache";
import { authorize } from "@/lib/auth-utils";
import { actionClient } from "@/lib/safe-action";
import { createUniversityStudent } from "@/services/university-students/save-university-student";
import { universityStudentSchema } from "./university-student.schema";

export const createUniversityStudentAction = actionClient
  .inputSchema(universityStudentSchema)
  .action(async ({ parsedInput }) => {
    await authorize("/university-students");
    const student = await createUniversityStudent(parsedInput);
    revalidatePath("/university-students", "layout");
    revalidatePath("/universities");
    revalidatePath("/families/[familyId]", "page");
    return student;
  });
