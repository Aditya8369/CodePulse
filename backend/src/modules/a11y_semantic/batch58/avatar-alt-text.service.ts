export class AvatarAltTextService {
  public getAvatarAlt(username?: string): string {
    if (!username || username.trim().length === 0) {
      return "User profile avatar";
    }
    return `Profile photo of ${username.trim()}`;
  }
}
