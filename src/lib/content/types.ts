/**
 * Shapes of the modules generated at build time by `plugins/blog-content.ts`
 * (`*.mdx?meta` and `*.mdx?search`). The plugin declares the same shapes from
 * its frontmatter schemas: keep both in sync.
 */

/** Frontmatter fields shared by every MDX file under `content/`. */
export interface PageMeta {
  author?: string;
  image?: string;
  summary?: string;
  title: string;
}

/** Metadata for one blog post (`content/blog/<slug>.mdx`). */
export interface PostMeta extends PageMeta {
  categories: Array<string>;
  draft: boolean;
  modifiedAt?: string;
  publishedAt: string;
  /** Estimated reading time in minutes (at least 1). */
  readingTime: number;
  /** File name without the `.mdx` extension; used in the URL. */
  slug: string;
  summary: string;
  tags: Array<string>;
  wordCount: number;
}

/** One searchable document, loaded lazily by the search dialog. */
export interface SearchDocument {
  draft: boolean;
  slug: string;
  summary: string;
  tags: Array<string>;
  /** Plain text of the post body (no markup, code blocks included). */
  text: string;
  title: string;
}
