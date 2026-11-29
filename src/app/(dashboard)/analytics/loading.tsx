import { DashboardPageSkeleton } from "@/components/layout/dashboard-skeleton";

export default function AnalyticsLoading() {
  return <DashboardPageSkeleton stats={4} cards={4} columns={2} />;
}
