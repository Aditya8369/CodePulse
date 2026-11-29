export interface DropzoneGuardResult {
  accepted: boolean;
  fileSizeBytes: number;
  mimeType: string;
  errorMessage?: string;
}

export class DropzoneUploadGuardService {
  private readonly MAX_BYTES = 2 * 1024 * 1024;
  private readonly VALID_MIMES = ['image/jpeg', 'image/png', 'image/webp'];

  public validateDropFile(
    fileSizeBytes: number,
    mimeType: string
  ): DropzoneGuardResult {
    if (fileSizeBytes > this.MAX_BYTES) {
      return {
        accepted: false,
        fileSizeBytes,
        mimeType,
        errorMessage: 'File exceeds 2MB limit'
      };
    }

    if (!this.VALID_MIMES.includes(mimeType)) {
      return {
        accepted: false,
        fileSizeBytes,
        mimeType,
        errorMessage: 'Invalid file format. Only JPEG, PNG, and WEBP supported'
      };
    }

    return {
      accepted: true,
      fileSizeBytes,
      mimeType
    };
  }
}
