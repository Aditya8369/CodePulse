export class AvatarUploadCoverageVerifierService {
  verifySizeBoundaries(sizeBytes: number, maxLimitBytes: number): boolean {
    return sizeBytes <= maxLimitBytes && sizeBytes > 0;
  }
}
