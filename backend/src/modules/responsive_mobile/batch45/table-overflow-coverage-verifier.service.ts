export interface TableCoverageResult {
  isCompliant: boolean;
}

export class TableOverflowCoverageVerifierService {
  public verifyScrollContainer(wrapperClass: string): TableCoverageResult {
    return {
      isCompliant: wrapperClass.includes('overflow-x-auto')
    };
  }
}
