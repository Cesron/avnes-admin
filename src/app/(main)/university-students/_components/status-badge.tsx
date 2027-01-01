import type { ComponentProps } from "react";
import { Badge } from "@/components/ui/badge";
import {
  STATUS_LABELS,
  type UniversityStudentStatus,
} from "@/types/university-student";

const variants: Record<
  UniversityStudentStatus,
  ComponentProps<typeof Badge>["variant"]
> = {
  active: "green-subtle",
  inactive: "amber-subtle",
  graduated: "blue-subtle",
  withdrew: "secondary",
  not_eligible: "red-subtle",
  unknown: "outline",
};

export function StatusBadge({ status }: { status: UniversityStudentStatus }) {
  return (
    <Badge variant={variants[status]} dot>
      {STATUS_LABELS[status]}
    </Badge>
  );
}
