import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { DashboardPageSkeleton } from "./dashboard-skeleton";

describe("DashboardPageSkeleton", () => {
  it("renders an accessible loading status", () => {
    render(<DashboardPageSkeleton />);

    const status = screen.getByRole("status");
    expect(status.getAttribute("aria-busy")).toBe("true");
    expect(screen.getByText("Loading page content")).toBeDefined();
  });

  it("renders 6 cards and no stat tiles by default", () => {
    render(<DashboardPageSkeleton />);

    expect(screen.getAllByTestId("dashboard-skeleton-card")).toHaveLength(6);
    expect(screen.queryAllByTestId("dashboard-skeleton-stat")).toHaveLength(0);
  });

  it("renders the requested number of cards and stat tiles", () => {
    render(<DashboardPageSkeleton cards={4} stats={4} />);

    expect(screen.getAllByTestId("dashboard-skeleton-card")).toHaveLength(4);
    expect(screen.getAllByTestId("dashboard-skeleton-stat")).toHaveLength(4);
  });
});
