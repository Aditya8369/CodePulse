export interface AvatarResponsiveProps {
  alt: string;
  sizeClass: string;
}

export class AvatarAltResponsiveService {
  public getResponsiveAvatarProps(username: string): AvatarResponsiveProps {
    return {
      alt: `${username}'s profile avatar`,
      sizeClass: "h-8 w-8 sm:h-10 sm:w-10 rounded-full object-cover"
    };
  }
}
