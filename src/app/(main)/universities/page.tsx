import type { Metadata } from "next";
import { Suspense } from "react";
import { ListSkeleton } from "@/components/loading-skeletons";
import { authorize } from "@/lib/auth-utils";
import { UniversitiesHeader } from "./_components/universities-header";
import { UniversitiesList } from "./_components/universities-list";
import { UniversityEditorProvider } from "./_context/university-editor";

export const metadata: Metadata = { title: "Universidades" };

export default async function UniversitiesPage() {
  await authorize("/universities");

  return (
    <UniversityEditorProvider>
      <UniversitiesHeader />
      <div className="py-6">
        <Suspense fallback={<ListSkeleton kind="universities" />}>
          <UniversitiesList />
        </Suspense>
      </div>
    </UniversityEditorProvider>
  );
}
