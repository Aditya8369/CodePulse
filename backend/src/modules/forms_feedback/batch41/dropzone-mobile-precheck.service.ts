export interface DropzoneMobileResult {
  isValid: boolean;
  error?: string;
  allowDragDrop: boolean;
  triggerNativeFilePicker: boolean;
  minTouchTargetSizePx: number;
}

export class DropzoneMobilePrecheckService {
  private readonly MAX_BYTES = 2 * 1024 * 1024; // 2MB
  private readonly ALLOWED_MIME = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];

  public handleFileInput(
    fileSizeBytes: number,
    mimeType: string,
    viewportWidth: number
  ): DropzoneMobileResult {
    const isMobile = viewportWidth < 640;
    const isValidSize = fileSizeBytes <= this.MAX_BYTES;
    const isValidType = this.ALLOWED_MIME.includes(mimeType);

    let error: string | undefined;
    if (!isValidType) {
      error = 'Unsupported file format. Please upload JPEG, PNG, WEBP, or GIF.';
    } else if (!isValidSize) {
      error = 'File exceeds maximum 2MB size limit.';
    }

    return {
      isValid: isValidSize && isValidType,
      error,
      allowDragDrop: !isMobile,
      triggerNativeFilePicker: isMobile,
      minTouchTargetSizePx: 48
    };
  }
}
