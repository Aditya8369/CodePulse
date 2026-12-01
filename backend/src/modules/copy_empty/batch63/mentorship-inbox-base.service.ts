export class MentorshipInboxBaseService {
  public getInboxEmptyState() {
    return {
      title: "Your mentorship inbox is empty",
      description: "When developers request your mentorship or accept your mentorship invitations, they will appear here.",
      action: "EXPLORE_COMMUNITY"
    };
  }
}
