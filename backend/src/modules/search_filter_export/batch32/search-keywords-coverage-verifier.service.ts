export class SearchKeywordsCoverageVerifier {
  verifyStoreBounds(keywords: string[], maxLimit: number = 5): {
    withinBounds: boolean;
    hasDuplicates: boolean;
    count: number;
  } {
    const withinBounds = keywords.length <= maxLimit;
    const lowerSet = new Set(keywords.map(k => k.toLowerCase()));
    const hasDuplicates = lowerSet.size < keywords.length;

    return {
      withinBounds,
      hasDuplicates,
      count: keywords.length
    };
  }
}
