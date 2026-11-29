export class RepoDeletionConfirmationService {
  validateConfirmation(expectedName: string, typedInput: string): {
    canDelete: boolean;
    reason?: string;
  } {
    const trimmedExpected = expectedName?.trim() || '';
    const trimmedInput = typedInput?.trim() || '';

    if (!trimmedExpected) {
      return { canDelete: false, reason: 'Expected repository name is not specified' };
    }
    if (!trimmedInput) {
      return { canDelete: false, reason: 'Confirmation input cannot be empty' };
    }
    if (trimmedExpected !== trimmedInput) {
      return { canDelete: false, reason: 'Typed name does not match repository name' };
    }
    return { canDelete: true };
  }

  generateAuditConfirmationPayload(repoId: string, repoName: string, userId: string) {
    const timestamp = new Date().toISOString();
    return {
      repoId,
      repoName,
      userId,
      confirmedAt: timestamp,
      status: 'CONFIRMED_FOR_DELETION'
    };
  }
}
