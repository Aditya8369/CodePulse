export class NotificationBellTooltipService {
  public getBellProps(unreadCount: number) {
    return {
      "aria-label": unreadCount > 0 ? `Notifications (${unreadCount} unread)` : "Notifications (no unread)",
      tooltipText: unreadCount > 0 ? `${unreadCount} unread notification${unreadCount === 1 ? "" : "s"}` : "No unread notifications",
      buttonClass: "relative p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-colors"
    };
  }
}
