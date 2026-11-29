export class SubstringHighlightCoverageVerifier {
  verifySegmentsReconstruction(originalText: string, segments: Array<{ text: string; isMatch: boolean }>): boolean {
    const reconstructed = segments.map(s => s.text).join('');
    return reconstructed === originalText;
  }
}
