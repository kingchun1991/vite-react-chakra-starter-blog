import { describe, expect, test } from 'vite-plus/test';

import { formatDate, toIsoDate } from './format-date';

describe('formatDate', () => {
  test('formats a date-only string without shifting the day', () => {
    expect(formatDate('2024-01-31')).toBe('Jan 31, 2024');
    expect(formatDate('2021-10-01')).toBe('Oct 1, 2021');
  });

  test('returns invalid input unchanged', () => {
    expect(formatDate('not a date')).toBe('not a date');
  });
});

describe('toIsoDate', () => {
  test('returns an ISO timestamp', () => {
    expect(toIsoDate('2024-01-31')).toBe('2024-01-31T00:00:00.000Z');
  });
});
