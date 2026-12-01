export class MentorBadgeLucideService {
  public getBadgeProps(mentorName: string) {
    return {
      role: "img" as const,
      "aria-label": `Verified Mentor badge for ${mentorName}`,
      iconClass: "h-4 w-4 text-sky-500 inline-block align-text-bottom",
      srText: "Verified Mentor"
    };
  }
}
