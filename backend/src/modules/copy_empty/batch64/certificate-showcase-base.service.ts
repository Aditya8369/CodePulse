export class CertificateShowcaseBaseService {
  public getEmptyShowcaseData() {
    return {
      headline: "No Certificates Available",
      prompt: "Pass benchmark challenge assessments to generate verifiable credentials.",
      cta: "Browse Challenges"
    };
  }
}
