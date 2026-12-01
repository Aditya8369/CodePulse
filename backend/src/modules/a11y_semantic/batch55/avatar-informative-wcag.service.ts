export interface AvatarWcagValidation {
  hasInformativeAlt: boolean;
  avoidsRedundantTerms: boolean;
  isWcagCompliant: boolean;
}

export class AvatarInformativeWcagService {
  public validateAvatarAlt(altText: string): AvatarWcagValidation {
    const clean = altText.trim().toLowerCase();
    const hasInformativeAlt = clean.length > 0 && clean !== "user" && clean !== "avatar";
    const avoidsRedundantTerms = !clean.startsWith("image of") && !clean.startsWith("picture of");
    return {
      hasInformativeAlt,
      avoidsRedundantTerms,
      isWcagCompliant: hasInformativeAlt && avoidsRedundantTerms
    };
  }
}
