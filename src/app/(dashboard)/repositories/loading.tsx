import { DashboardPageSkeleton } from "@/components/layout/dashboard-skeleton";

export default function RepositoriesLoading() {
  return <DashboardPageSkeleton cards={9} columns={3} />;
}
