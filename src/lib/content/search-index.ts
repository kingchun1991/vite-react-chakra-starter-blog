import type { SearchDocument } from '@/lib/content/types';

// Imported with `import()` by the search dialog only, so post text is not
// part of the main bundle.
const modules = import.meta.glob<SearchDocument>('/content/blog/*.mdx', {
  eager: true,
  import: 'default',
  query: '?search',
});

export const searchDocuments: Array<SearchDocument> = Object.values(
  modules
).filter((document) => import.meta.env.DEV || !document.draft);
