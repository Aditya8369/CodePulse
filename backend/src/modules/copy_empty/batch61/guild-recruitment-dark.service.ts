export class GuildRecruitmentDarkService {
  public getDarkBannerProps(guildName: string) {
    return {
      title: `Assemble your crew in ${guildName}`,
      className: "rounded-xl border border-zinc-800 bg-zinc-950/80 p-5 text-zinc-100 shadow-md backdrop-blur",
      buttonClass: "bg-emerald-500 hover:bg-emerald-600 text-zinc-950 font-semibold px-4 py-2 rounded-lg transition-colors"
    };
  }
}
