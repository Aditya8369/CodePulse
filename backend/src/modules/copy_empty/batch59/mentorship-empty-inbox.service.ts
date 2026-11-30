export interface EmptyInboxState {
  headline: string;
  subtext: string;
  actionLabel: string;
  actionUrl: string;
}

export class MentorshipEmptyInboxService {
  public getEmptyState(): EmptyInboxState {
    return {
      headline: "No pending mentorship requests",
      subtext: "Connect with senior engineers across open-source codebases to accelerate your code reviews and level up your skills.",
      actionLabel: "Find a Mentor",
      actionUrl: "/mentorship/explore"
    };
  }
}
