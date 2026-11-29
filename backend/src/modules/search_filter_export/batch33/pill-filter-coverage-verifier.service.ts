export class PillFilterCoverageVerifierService {
  verifyPillStateTransitions(initial: string[], toggleValue: string, expectedResult: string[]): boolean {
    const set = new Set(initial);
    if (set.has(toggleValue)) {
      set.delete(toggleValue);
    } else {
      set.add(toggleValue);
    }
    const actual = Array.from(set).sort();
    const expected = [...expectedResult].sort();
    return JSON.stringify(actual) === JSON.stringify(expected);
  }
}
