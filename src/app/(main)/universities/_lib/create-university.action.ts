"use server";

import { revalidatePath } from "next/cache";
import { authorize } from "@/lib/auth-utils";
import { actionClient } from "@/lib/safe-action";
import { createUniversity } from "@/services/universities/save-university";
import { universitySchema } from "./university.schema";

export const createUniversityAction = actionClient
  .inputSchema(universitySchema)
  .action(async ({ parsedInput }) => {
    await authorize("/universities");
    const university = await createUniversity(parsedInput);
    revalidatePath("/universities");
    revalidatePath("/university-students", "layout");
    return university;
  });
