export class BioCharLimitCountdownService {
  readonly MAX_CHARS: number;

  constructor(maxChars: number = 250) {
    this.MAX_CHARS = maxChars;
  }

  getCountdownState(text: string) {
    const length = (text || '').length;
    const remaining = this.MAX_CHARS - length;
    return {
      currentLength: length,
      maxLength: this.MAX_CHARS,
      remaining,
      isNearLimit: remaining <= 20 && remaining >= 0,
      isOverLimit: remaining < 0
    };
  }
}
