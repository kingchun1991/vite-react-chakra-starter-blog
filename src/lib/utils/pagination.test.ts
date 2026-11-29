import { describe, expect, test } from 'vite-plus/test';

import { getPageCount, getPageRange, PAGE_GAP, paginate } from './pagination';

describe('getPageCount', () => {
  test('rounds up and never returns less than one page', () => {
    expect(getPageCount(11, 5)).toBe(3);
    expect(getPageCount(10, 5)).toBe(2);
    expect(getPageCount(0, 5)).toBe(1);
  });
});

describe('paginate', () => {
  const items = [1, 2, 3, 4, 5, 6, 7];

  test('returns the items of a 1-based page', () => {
    expect(paginate(items, 1, 3)).toEqual([1, 2, 3]);
    expect(paginate(items, 3, 3)).toEqual([7]);
  });

  test('returns an empty list past the last page', () => {
    expect(paginate(items, 4, 3)).toEqual([]);
  });
});

describe('getPageRange', () => {
  test('lists every page when the range is short', () => {
    expect(getPageRange(1, 1)).toEqual([1]);
    expect(getPageRange(3, 7)).toEqual([1, 2, 3, 4, 5, 6, 7]);
  });

  test('adds gaps around the current page in long ranges', () => {
    expect(getPageRange(6, 10)).toEqual([1, PAGE_GAP, 5, 6, 7, PAGE_GAP, 10]);
  });

  test('omits the gap next to the first or last page', () => {
    expect(getPageRange(2, 10)).toEqual([1, 2, 3, PAGE_GAP, 10]);
    expect(getPageRange(10, 10)).toEqual([1, PAGE_GAP, 9, 10]);
  });
});
