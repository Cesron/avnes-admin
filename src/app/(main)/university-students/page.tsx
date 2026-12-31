import type { Metadata } from "next";
import { Suspense } from "react";
import { ListSkeleton } from "@/components/loading-skeletons";
import { authorize } from "@/lib/auth-utils";
import { type SearchParams, singleParam } from "@/lib/pagination";
import { getFamiliesOptions } from "@/services/families/get-families-options";
import { getUniversities } from "@/services/universities/get-universities";
import { getUniversityStudents } from "@/services/university-students/get-university-students";
import type { University } from "@/types/university";
import { UniversityStudentsHeader } from "./_components/university-students-header";
import { UniversityStudentsListView } from "./_components/university-students-list-view";
import { UniversityStudentEditorProvider } from "./_context/university-student-editor";

export const metadata: Metadata = { title: "Universitarios" };

export default async function UniversityStudentsPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  await authorize("/university-students");
  const [query, universities, families] = await Promise.all([
    searchParams,
    getUniversities(),
    getFamiliesOptions(),
  ]);

  return (
    <UniversityStudentEditorProvider
      universities={universities}
      familyCodes={families.map((family) => family.penpal_code)}
    >
      <UniversityStudentsHeader />
      <div className="py-6">
        <Suspense fallback={<ListSkeleton kind="university-students" />}>
          <Results query={query} universities={universities} />
        </Suspense>
      </div>
    </UniversityStudentEditorProvider>
  );
}

async function Results({
  query,
  universities,
}: {
  query: SearchParams;
  universities: University[];
}) {
  const page = await getUniversityStudents({
    search: singleParam(query.search),
    universityId: singleParam(query.universityId),
    status: singleParam(query.status),
    after: singleParam(query.after),
    before: singleParam(query.before),
  });

  return <UniversityStudentsListView page={page} universities={universities} />;
}
