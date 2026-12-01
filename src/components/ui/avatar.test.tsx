import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { Avatar, AvatarFallback, AvatarGroup } from "./avatar";

describe("Avatar hover zoom and tooltip", () => {
  it("renders avatar with zoomOnHover class and title tooltip", () => {
    const { container } = render(
      <Avatar zoomOnHover tooltip="Linus Torvalds">
        <AvatarFallback>LT</AvatarFallback>
      </Avatar>,
    );

    const avatar = container.querySelector("[data-slot='avatar']");
    expect(avatar).toBeInTheDocument();
    expect(avatar?.className).toContain("hover:scale-115");
    expect(avatar?.getAttribute("title")).toBe("Linus Torvalds");
  });

  it("renders AvatarGroup with smooth hover zoom transition classes", () => {
    const { container } = render(
      <AvatarGroup>
        <Avatar>
          <AvatarFallback>A</AvatarFallback>
        </Avatar>
        <Avatar>
          <AvatarFallback>B</AvatarFallback>
        </Avatar>
      </AvatarGroup>,
    );

    const group = container.querySelector("[data-slot='avatar-group']");
    expect(group).toBeInTheDocument();
    expect(group?.className).toContain("*:data-[slot=avatar]:hover:scale-120");
  });

  it("renders avatar with status indicator badge", () => {
    const { container } = render(
      <Avatar status="online">
        <AvatarFallback>JD</AvatarFallback>
      </Avatar>,
    );

    const statusBadge = container.querySelector("[data-slot='avatar-status']");
    expect(statusBadge).toBeInTheDocument();
    expect(statusBadge?.className).toContain("bg-emerald-500");
  });

  it("renders default avatar without zoom class when zoomOnHover is false", () => {
    const { container } = render(
      <Avatar>
        <AvatarFallback>CP</AvatarFallback>
      </Avatar>,
    );

    const avatar = container.querySelector("[data-slot='avatar']");
    expect(avatar).toBeInTheDocument();
    expect(avatar?.className).not.toContain("hover:scale-115");
  });

  it("scales AvatarFallback font size down to text-[10px] on compact 24px (sm) avatars (#5720)", () => {
    const { container } = render(
      <Avatar size="sm">
        <AvatarFallback>DK</AvatarFallback>
      </Avatar>,
    );

    const avatar = container.querySelector("[data-slot='avatar']");
    const fallback = container.querySelector("[data-slot='avatar-fallback']");
    expect(avatar).toHaveAttribute("data-size", "sm");
    expect(avatar?.className).toContain("data-[size=sm]:size-6");
    expect(fallback?.className).toContain("group-data-[size=sm]/avatar:text-[10px]");
    expect(fallback?.className).toContain("group-data-[size=sm]/avatar:leading-none");
  });
});
