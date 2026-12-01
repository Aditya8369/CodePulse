import { describe, it, expect, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { AchievementCard } from "./achievement-card";
import type { Achievement } from "@/types";

const baseAchievement: Achievement = {
  id: "ach-1",
  title: "Night Owl",
  description: "Push 50 commits after midnight",
  icon: "Flame",
  rarity: "epic",
  xpReward: 300,
  isUnlocked: false,
  progress: 0,
  target: 50,
  category: "commits",
};

describe("AchievementCard Component (#5719)", () => {
  it("applies uniform grayscale filter and centered padlock overlay for locked achievements", () => {
    const { container } = render(<AchievementCard achievement={baseAchievement} />);

    const card = container.querySelector("#achievement-ach-1");
    expect(card).toBeInTheDocument();
    expect(card?.className).toContain("grayscale");
    expect(card?.className).toContain("opacity-75");

    const padlockBadge = screen.getByTestId("locked-padlock-badge");
    expect(padlockBadge.className).toContain("inline-flex");
    expect(padlockBadge.className).toContain("items-center");
    expect(padlockBadge.className).toContain("justify-center");
  });

  it("omits grayscale and padlock badge when achievement is unlocked and triggers keyboard activation", () => {
    const onClick = vi.fn();
    const unlocked: Achievement = {
      ...baseAchievement,
      id: "ach-2",
      isUnlocked: true,
      progress: 50,
      unlockedAt: "2026-11-30T10:00:00Z",
    };

    const { container } = render(<AchievementCard achievement={unlocked} onClick={onClick} />);
    const card = container.querySelector("#achievement-ach-2")!;
    expect(card.className).not.toContain("grayscale");
    expect(screen.queryByTestId("locked-padlock-badge")).not.toBeInTheDocument();

    fireEvent.keyDown(card, { key: "Enter" });
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
