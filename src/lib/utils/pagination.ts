/** Ellipsis marker in a page range. */
export const PAGE_GAP = 'gap';

export type PageRangeItem = number | typeof PAGE_GAP;

/** Page numbers always shown on each side of the current page. */
const SIBLINGS = 1;
/** first + last + current + siblings + two gaps */
const MAX_ITEMS_WITHOUT_GAPS = 5 + 2 * SIBLINGS;

export const getPageCount = (itemCount: number, pageSize: number) =>
  Math.max(1, Math.ceil(itemCount / pageSize));

/** The items shown on `page` (1-based). */
export const paginate = <T>(
  items: Array<T>,
  page: number,
  pageSize: number
): Array<T> => items.slice((page - 1) * pageSize, page * pageSize);

/**
 * Page numbers to render, with gaps for long ranges:
 * `getPageRange(6, 10)` → `[1, 'gap', 5, 6, 7, 'gap', 10]`.
 */
export const getPageRange = (
  current: number,
  total: number
): Array<PageRangeItem> => {
  if (total <= MAX_ITEMS_WITHOUT_GAPS) {
    return Array.from({ length: total }, (_, index) => index + 1);
  }

  const start = Math.max(2, current - SIBLINGS);
  const end = Math.min(total - 1, current + SIBLINGS);
  const range: Array<PageRangeItem> = [1];

  if (start > 2) {
    range.push(PAGE_GAP);
  }
  for (let page = start; page <= end; page += 1) {
    range.push(page);
  }
  if (end < total - 1) {
    range.push(PAGE_GAP);
  }
  range.push(total);

  return range;
};
