import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import DashboardLoading from "./loading";
import LeaderboardLoading from "./leaderboard/loading";
import ChallengesLoading from "./challenges/loading";
import AnalyticsLoading from "./analytics/loading";
import RepositoriesLoading from "./repositories/loading";

describe("Dashboard route loading states", () => {
  it("renders the default dashboard skeleton", () => {
    render(<DashboardLoading />);
    expect(screen.getByRole("status")).toBeDefined();
    expect(screen.getAllByTestId("dashboard-skeleton-card")).toHaveLength(6);
  });

  it("renders the leaderboard skeleton", () => {
    render(<LeaderboardLoading />);
    expect(screen.getByLabelText("Loading leaderboard rankings")).toBeDefined();
  });

  it("renders the challenges skeleton with stats and 6 cards", () => {
    render(<ChallengesLoading />);
    expect(screen.getAllByTestId("dashboard-skeleton-stat")).toHaveLength(4);
    expect(screen.getAllByTestId("dashboard-skeleton-card")).toHaveLength(6);
  });

  it("renders the analytics skeleton with stats and 4 cards", () => {
    render(<AnalyticsLoading />);
    expect(screen.getAllByTestId("dashboard-skeleton-stat")).toHaveLength(4);
    expect(screen.getAllByTestId("dashboard-skeleton-card")).toHaveLength(4);
  });

  it("renders the repositories skeleton with 9 cards", () => {
    render(<RepositoriesLoading />);
    expect(screen.getAllByTestId("dashboard-skeleton-card")).toHaveLength(9);
  });
});
