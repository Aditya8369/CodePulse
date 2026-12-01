import { describe, it, expect, vi, beforeEach } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { NotificationBell } from "./notification-bell";

const mockUseNotifications = vi.fn();

vi.mock("@/hooks/use-notifications", () => ({
  useNotifications: () => mockUseNotifications(),
}));

describe("NotificationBell Component", () => {
  beforeEach(() => {
    mockUseNotifications.mockReturnValue({
      notifications: [
        {
          id: "n-1",
          type: "BATTLE_INVITE",
          title: "1v1 Challenge",
          message: "Alex challenged you to a duel",
          isRead: false,
          createdAt: "2m ago",
        },
      ],
      unreadCount: 2,
      markAsRead: vi.fn(),
      markAllAsRead: vi.fn(),
      clearAll: vi.fn(),
    });
  });

  it("renders accessible aria-label, hover ring, and active scale classes for unread alerts", () => {
    render(<NotificationBell />);

    const trigger = screen.getByRole("button", { name: "2 unread notifications" });
    expect(trigger).toBeInTheDocument();
    expect(trigger.className).toContain("hover:ring-2");
    expect(trigger.className).toContain("active:scale-95");
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(screen.getByTestId("notification-unread-badge")).toHaveTextContent("2");
  });

  it("updates aria-label cleanly when zero unread notifications remain and toggles popover", () => {
    mockUseNotifications.mockReturnValue({
      notifications: [],
      unreadCount: 0,
      markAsRead: vi.fn(),
      markAllAsRead: vi.fn(),
      clearAll: vi.fn(),
    });

    render(<NotificationBell />);
    const trigger = screen.getByRole("button", { name: "Notifications (all caught up)" });
    expect(screen.queryByTestId("notification-unread-badge")).not.toBeInTheDocument();

    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText("No notifications right now.")).toBeInTheDocument();
  });
});
