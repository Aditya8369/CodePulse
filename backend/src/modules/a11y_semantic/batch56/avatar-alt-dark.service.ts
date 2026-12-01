export interface AvatarDarkResult {
  alt: string;
  ringClass: string;
  isInformative: boolean;
}

export class AvatarAltDarkService {
  public getAvatarDarkProps(username: string): AvatarDarkResult {
    const clean = username.trim();
    return {
      alt: `${clean}'s profile avatar`,
      ringClass: "ring-2 ring-zinc-700 dark:ring-zinc-600",
      isInformative: clean.length > 0 && clean.toLowerCase() !== "user"
    };
  }
}
