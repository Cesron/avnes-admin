"use client";

import { ArrowRightIcon } from "lucide-react";
import Link from "next/link";
import { useId } from "react";
import { EditButton } from "@/components/edit-button";
import { Button } from "@/components/ui/button";
import type { UniversityWithCount } from "@/services/universities/get-universities";
import { useUniversityEditor } from "../_context/university-editor";

export function UniversityCard({
  university,
}: {
  university: UniversityWithCount;
}) {
  const openEditor = useUniversityEditor();
  const headingId = useId();
  const count = university.student_count;

  return (
    <article
      aria-labelledby={headingId}
      className="flex h-full flex-col gap-4 rounded-xl border bg-card p-5"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 space-y-1">
          <p className="text-sm font-medium text-muted-foreground wrap-anywhere">
            {university.acronym}
          </p>
          <h2
            id={headingId}
            className="text-base font-semibold leading-snug wrap-anywhere"
          >
            {university.name}
          </h2>
        </div>
        <EditButton
          className="-mt-1 -mr-1 size-11 shrink-0"
          aria-label={`Editar ${university.name}`}
          onClick={() => openEditor(university)}
        />
      </div>
      <div className="mt-auto">
        {count > 0 ? (
          <Button
            asChild
            variant="outline"
            className="min-h-11 w-full justify-between"
          >
            <Link
              href={`/university-students?universityId=${university.id}`}
              aria-label={`Ver ${count} ${count === 1 ? "universitario" : "universitarios"} de ${university.name}`}
            >
              <span className="tabular-nums">
                {count} {count === 1 ? "universitario" : "universitarios"}
              </span>
              <ArrowRightIcon aria-hidden="true" />
            </Link>
          </Button>
        ) : (
          <p className="flex min-h-11 items-center text-sm text-muted-foreground">
            Sin universitarios
          </p>
        )}
      </div>
    </article>
  );
}
