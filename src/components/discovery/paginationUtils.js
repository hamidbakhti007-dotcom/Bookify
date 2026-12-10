export const ITEMS_PER_PAGE = 3

export function paginateItems(items, requestedPage, pageSize = ITEMS_PER_PAGE) {
  const totalPages = Math.max(1, Math.ceil(items.length / pageSize))
  const currentPage = Math.min(Math.max(1, requestedPage), totalPages)
  const pageItems = items.slice((currentPage - 1) * pageSize, currentPage * pageSize)

  return {
    currentPage,
    totalPages,
    pageItems,
  }
}
