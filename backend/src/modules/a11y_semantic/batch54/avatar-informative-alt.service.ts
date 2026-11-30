export interface AvatarAccessibilityProps {
  alt: string;
  role: string;
  "aria-label": string;
}

export class AvatarInformativeAltService {
  public getAvatarProps(username?: string, displayName?: string): AvatarAccessibilityProps {
    const effectiveName = displayName?.trim() || username?.trim() || "Anonymous Contributor";
    return {
      alt: `${effectiveName}'s profile avatar`,
      role: "img",
      "aria-label": `${effectiveName}'s profile avatar`
    };
  }
}
