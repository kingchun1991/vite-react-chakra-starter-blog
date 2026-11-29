import { describe, expect, test } from 'vite-plus/test';

import { slugify } from './slugify';

describe('slugify', () => {
  test('lowercases and hyphenates words', () => {
    expect(slugify('Chakra UI')).toBe('chakra-ui');
    expect(slugify('Beginners Guide')).toBe('beginners-guide');
  });

  test('drops punctuation but keeps non-latin letters', () => {
    expect(slugify('Next.js')).toBe('nextjs');
    expect(slugify('國際化')).toBe('國際化');
  });
});
