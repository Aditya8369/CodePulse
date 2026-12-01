"use client";

import { MotionConfig } from "motion/react";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

const COLUMN_CLASSES = {
  1: "grid-cols-1",
  2: "grid-cols-1 md:grid-cols-2",
  3: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
} as const;

export interface DashboardPageSkeletonProps {
  /** Number of content cards to render. */
  cards?: number;
  /** Number of small stat tiles shown above the cards (0 hides the row). */
  stats?: number;
  /** Responsive column layout of the card grid. */
  columns?: keyof typeof COLUMN_CLASSES;
  className?: string;
}

/**
 * Generic page-level loading skeleton used by the dashboard `loading.tsx`
 * route files. Mirrors a typical dashboard page: header, optional stat row,
 * and a grid of cards, so content does not jump when the real page appears.
 */
export function DashboardPageSkeleton({
  cards = 6,
  stats = 0,
  columns = 3,
  className,
}: DashboardPageSkeletonProps) {
  return (
    <MotionConfig reducedMotion="user">
      <div
        role="status"
        aria-busy="true"
        aria-live="polite"
        className={cn("space-y-6", className)}
      >
        <span className="sr-only">Loading page content</span>

        {/* Page header */}
        <div className="space-y-2">
          <Skeleton className="h-8 w-56 max-w-full" />
          <Skeleton className="h-4 w-80 max-w-full" />
        </div>

        {/* Optional stat tiles */}
        {stats > 0 && (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {Array.from({ length: stats }).map((_, i) => (
              <Skeleton
                key={i}
                data-testid="dashboard-skeleton-stat"
                className="h-20 rounded-2xl"
              />
            ))}
          </div>
        )}

        {/* Content cards */}
        <div className={cn("grid gap-4", COLUMN_CLASSES[columns])}>
          {Array.from({ length: cards }).map((_, i) => (
            <Skeleton
              key={i}
              data-testid="dashboard-skeleton-card"
              className="h-32 rounded-2xl"
            />
          ))}
        </div>
      </div>
    </MotionConfig>
  );
}