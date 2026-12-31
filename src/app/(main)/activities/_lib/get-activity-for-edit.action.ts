"use server";

import { authorize } from "@/lib/auth-utils";
import { getActivityForEdit } from "@/services/activities/get-activity-for-edit";

export async function getActivityForEditAction(activityId: string) {
  await authorize("/activities");

  return await getActivityForEdit(activityId);
}
