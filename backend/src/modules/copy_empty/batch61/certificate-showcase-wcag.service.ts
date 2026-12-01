export class CertificateShowcaseWcagService {
  public getShowcaseWcagProps() {
    return {
      headingRole: "heading" as const,
      ariaLevel: 3,
      title: "No Earned Certificates Showcase",
      exploreAriaLabel: "Explore accredited coding certifications to showcase on your profile"
    };
  }
}
