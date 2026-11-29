export class DirtyFormCoverageVerifierService {
  verifyDirtyFieldDetection(initial: Record<string, any>, modified: Record<string, any>, expectedDirtyFields: string[]): boolean {
    const detected: string[] = [];
    for (const key of Object.keys(modified)) {
      if (JSON.stringify(initial[key]) !== JSON.stringify(modified[key])) {
        detected.push(key);
      }
    }
    return JSON.stringify(detected.sort()) === JSON.stringify(expectedDirtyFields.sort());
  }
}
