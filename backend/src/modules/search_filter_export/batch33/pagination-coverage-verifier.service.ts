export class PaginationCoverageVerifierService {
  verifyPaginationSlices(totalItems: number, pageSize: number, totalPages: number): {
    isValid: boolean;
    coveragePct: number;
  } {
    if (totalItems <= 0) {
      return { isValid: totalPages === 1, coveragePct: 100 };
    }
    const expectedPages = Math.ceil(totalItems / pageSize);
    const isValid = expectedPages === totalPages;
    return {
      isValid,
      coveragePct: isValid ? 100 : Math.round((Math.min(expectedPages, totalPages) / Math.max(expectedPages, totalPages)) * 100)
    };
  }
}
