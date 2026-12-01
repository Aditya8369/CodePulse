import { DashboardPageSkeleton } from "@/components/layout/dashboard-skeleton";

export default function ChallengesLoading() {
  return <DashboardPageSkeleton stats={4} cards={6} columns={2} />;
}
