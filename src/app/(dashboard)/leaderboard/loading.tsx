import { Skeleton } from "@/components/ui/skeleton";
import { LeaderboardTableSkeleton } from "@/components/leaderboard/leaderboard-skeleton";

export default function LeaderboardLoading() {
  return (
    <div className="space-y-6">
      <Skeleton className="h-8 w-48" />
      <LeaderboardTableSkeleton />
    </div>
  );
}
