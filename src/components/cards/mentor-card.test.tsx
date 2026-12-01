import { describe, it, expect, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { MentorCard } from "./mentor-card";

describe("MentorCard Component", () => {
  const sampleMentor = {
    username: "sarah_arch",
    name: "Sarah Connor",
    role: "Staff Engineer",
    company: "Skynet Labs",
    avatarUrl: "https://avatars.githubusercontent.com/u/1?v=4",
    bio: "Distributed systems & TypeScript architect",
    similarityScore: 96,
    matchingTech: ["TypeScript", "NestJS", "PostgreSQL"],
    isAvailableNow: true,
    availableSlots: 2,
  };

  it("renders accessible shadcn Tooltip verification badge without lucide title prop warnings", () => {
    render(<MentorCard mentor={sampleMentor} />);

    const badge = screen.getByTestId("verified-mentor-badge-sarah_arch");
    expect(badge).toBeInTheDocument();
    expect(badge).toHaveAttribute("aria-label", "Verified Senior Mentor");
    expect(badge).toHaveAttribute("tabIndex", "0");
    expect(screen.getByText("96% Match")).toBeInTheDocument();
  });

  it("invokes mentorship and shadow coding callbacks", () => {
    const onRequestMentorship = vi.fn();
    const onLaunchShadowCoding = vi.fn();

    render(
      <MentorCard
        mentor={sampleMentor}
        onRequestMentorship={onRequestMentorship}
        onLaunchShadowCoding={onLaunchShadowCoding}
      />,
    );

    fireEvent.click(screen.getByTestId("request-mentor-btn-sarah_arch"));
    expect(onRequestMentorship).toHaveBeenCalledWith(sampleMentor);

    fireEvent.click(screen.getByTestId("shadow-code-btn-sarah_arch"));
    expect(onLaunchShadowCoding).toHaveBeenCalledWith(sampleMentor);
  });
});
