"use server";

import { revalidatePath } from "next/cache";
import { authorize } from "@/lib/auth-utils";
import { actionClient } from "@/lib/safe-action";
import { updateUniversity } from "@/services/universities/save-university";
import { editUniversitySchema } from "./university.schema";

export const editUniversityAction = actionClient
  .inputSchema(editUniversitySchema)
  .action(async ({ parsedInput: { id, ...input } }) => {
    await authorize("/universities");
    const university = await updateUniversity(id, input);
    revalidatePath("/universities");
    revalidatePath("/university-students", "layout");
    return university;
  });
