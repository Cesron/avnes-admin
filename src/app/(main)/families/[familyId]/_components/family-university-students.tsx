import { ArrowRightIcon } from "lucide-react";
import Link from "next/link";
import { StatusBadge } from "@/app/(main)/university-students/_components/status-badge";
import { getFamilyUniversityStudents } from "@/services/university-students/get-family-university-students";

export async function FamilyUniversityStudents({
  familyId,
}: {
  familyId: string;
}) {
  const students = await getFamilyUniversityStudents(familyId);
  if (students.length === 0) return null;

  return (
    <section aria-labelledby="family-university-students" className="space-y-4">
      <h2 id="family-university-students" className="text-lg font-semibold">
        Universitarios de la familia
      </h2>
      <ul className="divide-y overflow-hidden rounded-xl border bg-card">
        {students.map((student) => (
          <li key={student.id}>
            <Link
              href={`/university-students/${student.id}`}
              className="flex min-h-16 items-center justify-between gap-4 px-5 py-3 text-sm hover:bg-accent focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
            >
              <span className="min-w-0 space-y-1">
                <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="font-medium wrap-anywhere">
                    {student.name}
                  </span>
                  <StatusBadge status={student.status} />
                </span>
                <span className="block text-muted-foreground wrap-anywhere">
                  {student.university_acronym} · {student.career}
                </span>
              </span>
              <ArrowRightIcon aria-hidden="true" className="size-4 shrink-0" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
