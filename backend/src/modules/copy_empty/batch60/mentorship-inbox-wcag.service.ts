export class MentorshipInboxWcagService {
  public getWcagState() {
    return {
      headingRole: "heading" as const,
      ariaLevel: 3,
      contrastButtonClass: "inline-flex items-center px-4 py-2 font-medium bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-md"
    };
  }
}
