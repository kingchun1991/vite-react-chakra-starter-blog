import type { SearchDocument } from '@/lib/content/types';

export type SearchResult = {
  /** Text around the first match in the post body, if the body matched. */
  excerpt?: string;
  slug: string;
  summary: string;
  tags: Array<string>;
  title: string;
};

const EXCERPT_BEFORE = 60;
const EXCERPT_AFTER = 120;
const DEFAULT_LIMIT = 8;
const WHITESPACE_REGEX = /\s+/u;

const WEIGHTS = { summary: 2, tags: 2, text: 1, title: 4 } as const;

const getExcerpt = (text: string, term: string) => {
  const index = text.toLowerCase().indexOf(term);
  if (index === -1) {
    return;
  }
  let start = Math.max(0, index - EXCERPT_BEFORE);
  // Start at a word boundary rather than in the middle of a word.
  if (start > 0) {
    const nextSpace = text.indexOf(' ', start);
    start = nextSpace === -1 || nextSpace >= index ? start : nextSpace + 1;
  }
  const end = Math.min(text.length, index + term.length + EXCERPT_AFTER);
  const prefix = start > 0 ? '…' : '';
  const suffix = end < text.length ? '…' : '';
  return `${prefix}${text.slice(start, end).trim()}${suffix}`;
};

const scoreDocument = (document: SearchDocument, terms: Array<string>) => {
  const fields = {
    summary: document.summary.toLowerCase(),
    tags: document.tags.join(' ').toLowerCase(),
    text: document.text.toLowerCase(),
    title: document.title.toLowerCase(),
  };

  let score = 0;
  for (const term of terms) {
    let termScore = 0;
    for (const field of Object.keys(fields) as Array<keyof typeof fields>) {
      if (fields[field].includes(term)) {
        termScore += WEIGHTS[field];
      }
    }
    // Every term has to match somewhere.
    if (termScore === 0) {
      return 0;
    }
    score += termScore;
  }
  return score;
};

/** Case-insensitive search; every word of `query` has to match. */
export const searchPosts = (
  documents: Array<SearchDocument>,
  query: string,
  limit = DEFAULT_LIMIT
): Array<SearchResult> => {
  const terms = query
    .toLowerCase()
    .trim()
    .split(WHITESPACE_REGEX)
    .filter(Boolean);
  if (terms.length === 0) {
    return [];
  }

  return documents
    .map((document) => ({ document, score: scoreDocument(document, terms) }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ document }) => ({
      excerpt: getExcerpt(document.text, terms[0] ?? ''),
      slug: document.slug,
      summary: document.summary,
      tags: document.tags,
      title: document.title,
    }));
};
