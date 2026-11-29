export class RepositoryPaginationService {
  getSliceBounds(totalCount: number, page: number, perPage: number) {
    const validPerPage = [10, 25, 50, 100].includes(perPage) ? perPage : 10;
    const totalPages = Math.max(1, Math.ceil(totalCount / validPerPage));
    const validPage = Math.min(Math.max(1, page), totalPages);
    const start = (validPage - 1) * validPerPage;
    const end = Math.min(start + validPerPage, totalCount);

    return {
      page: validPage,
      perPage: validPerPage,
      totalPages,
      start,
      end
    };
  }
}
