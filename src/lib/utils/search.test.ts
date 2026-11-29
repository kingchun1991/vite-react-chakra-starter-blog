import { describe, expect, test } from 'vite-plus/test';

import type { SearchDocument } from '@/lib/content/types';

import { searchPosts } from './search';

const WORD_BOUNDARY_EXCERPT_REGEX = /^…(lorem|ipsum) /u;

const documents: Array<SearchDocument> = [
  {
    draft: false,
    slug: 'tables',
    summary: 'Responsive tables',
    tags: ['guide'],
    text: 'Markdown tables render with Chakra UI styling. Check them before you deploy.',
    title: 'Table support',
  },
  {
    draft: false,
    slug: 'deploy',
    summary: 'Ship the blog',
    tags: ['cloudflare', 'guide'],
    text: 'Build the site and upload dist/client to Cloudflare Pages.',
    title: 'Deploying',
  },
];

describe('searchPosts', () => {
  test('returns nothing for an empty query', () => {
    expect(searchPosts(documents, '   ')).toEqual([]);
  });

  test('matches title, tags and body text case-insensitively', () => {
    expect(searchPosts(documents, 'TABLE').map(({ slug }) => slug)).toEqual([
      'tables',
    ]);
    expect(
      searchPosts(documents, 'cloudflare').map(({ slug }) => slug)
    ).toEqual(['deploy']);
  });

  test('requires every word to match', () => {
    expect(
      searchPosts(documents, 'guide chakra').map(({ slug }) => slug)
    ).toEqual(['tables']);
  });

  test('ranks title matches above body matches', () => {
    expect(searchPosts(documents, 'deploy').map(({ slug }) => slug)).toEqual([
      'deploy',
      'tables',
    ]);
  });

  test('builds an excerpt around the first body match', () => {
    const [result] = searchPosts(documents, 'upload');
    expect(result?.excerpt).toContain('upload dist/client');
  });

  test('starts a trimmed excerpt at a word boundary', () => {
    const longText = `${'lorem ipsum '.repeat(20)}needle in the haystack`;
    const [result] = searchPosts(
      [
        {
          ...documents[0],
          slug: 'long',
          text: longText,
          title: 'Long',
        } as SearchDocument,
      ],
      'needle'
    );
    expect(result?.excerpt).toMatch(WORD_BOUNDARY_EXCERPT_REGEX);
  });
});
