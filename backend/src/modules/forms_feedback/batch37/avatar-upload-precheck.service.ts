export class AvatarUploadPrecheckService {
  readonly MAX_BYTES: number = 2 * 1024 * 1024; // 2MB
  readonly ALLOWED_TYPES: readonly string[] = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];

  validateFile(file: { name: string; size: number; type: string }): {
    isValid: boolean;
    error?: string;
  } {
    if (!file) {
      return { isValid: false, error: 'No file provided' };
    }
    if (file.size > this.MAX_BYTES) {
      const sizeMb = (file.size / (1024 * 1024)).toFixed(2);
      return { isValid: false, error: `File size (${sizeMb}MB) exceeds the 2MB limit` };
    }
    if (!this.ALLOWED_TYPES.includes(file.type)) {
      return { isValid: false, error: `File type '${file.type}' is not supported. Use JPG, PNG, WEBP, or GIF.` };
    }
    return { isValid: true };
  }
}
