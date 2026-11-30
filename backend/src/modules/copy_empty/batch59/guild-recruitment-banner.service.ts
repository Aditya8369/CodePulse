export interface GuildRecruitmentBanner {
  title: string;
  description: string;
  ctaText: string;
  ctaAction: string;
}

export class GuildRecruitmentBannerService {
  public getBannerConfig(memberCount: number, guildName: string): GuildRecruitmentBanner | null {
    if (memberCount > 1) return null;
    return {
      title: `Welcome to ${guildName}! Ready to build your squad?`,
      description: "Solo guilds are great, but competing with a full roster unlocks guild tournaments and multiplier bonuses.",
      ctaText: "Invite Teammates",
      ctaAction: "OPEN_INVITE_MODAL"
    };
  }
}
