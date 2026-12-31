import { HeaderSkeleton, LoadingRegion } from "@/components/loading-skeletons";
import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <>
      <HeaderSkeleton />
      <LoadingRegion className="py-6 sm:py-8">
        <div className="space-y-8">
          <Skeleton className="h-[640px] rounded-xl sm:h-80" />
          <Skeleton className="h-72 rounded-xl" />
        </div>
      </LoadingRegion>
    </>
  );
}
