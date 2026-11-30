export class GuildRecruitmentWcagService {
  public getRecruitmentBannerAria(guildName: string) {
    return {
      role: "region",
      "aria-label": `Recruitment announcement for ${guildName}`,
      containerClass: "bg-primary/10 border border-primary/20 text-foreground p-4 rounded-lg flex items-center justify-between"
    };
  }
}
