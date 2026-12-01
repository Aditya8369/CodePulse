export class GuildRecruitmentMobileService {
  public getMobileRecruitmentProps(guildName: string) {
    return {
      containerClass: "flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 p-4 rounded-xl border bg-card text-card-foreground shadow-sm",
      buttonClass: "w-full sm:w-auto px-4 py-2.5 rounded-lg bg-primary text-primary-foreground font-semibold text-sm touch-manipulation text-center",
      title: `Build squad: ${guildName}`
    };
  }
}
