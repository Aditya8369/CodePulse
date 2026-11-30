export class GuildRecruitmentBaseService {
  public getRecruitmentConfig(memberCount: number, guildName: string) {
    if (memberCount > 1) return null;
    return {
      title: `Recruit for ${guildName}`,
      description: "Invite fellow contributors to boost your guild level and collaborate on bounties.",
      actionLabel: "Invite Members"
    };
  }
}
