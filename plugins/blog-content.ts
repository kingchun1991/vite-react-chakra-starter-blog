import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { createProcessor } from '@mdx-js/mdx';
import type { Options as MdxOptions } from '@mdx-js/rollup';
import mdx from '@mdx-js/rollup';
import remarkFrontmatter from 'remark-frontmatter';
import type { Plugin } from 'vite-plus';
import { parse as parseYaml } from 'yaml';
import { z } from 'zod';

/**
 * MDX content pipeline for the blog.
 *
 * - `*.mdx` compiles to a React component through `@mdx-js/rollup`. Each post
 *   becomes its own chunk, loaded only on the page that renders it.
 * - `*.mdx?meta` loads as `export default <PostMeta | PageMeta>`: validated
 *   frontmatter plus reading time, without the post body. Post lists import
 *   these so the home page does not bundle every post.
 * - `*.mdx?search` loads as `export default <SearchDocument>`: the plain text
 *   of the post, used by the lazily loaded search index.
 *
 * Both queries are plain Vite modules, so `import.meta.glob` picks up new
 * files and edits trigger HMR like any other source file.
 */

const META_QUERY = 'meta';
const SEARCH_QUERY = 'search';
const MDX_EXTENSION = '.mdx';
const WORDS_PER_MINUTE = 200;

// CJK characters have no spaces between words; count each as one word.
const CJK_CHARACTER_REGEX = /[぀-ヿ㐀-䶿一-鿿가-힯]/gu;
const WORD_REGEX = /[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu;
const WHITESPACE_REGEX = /\s+/gu;

// Nodes whose `value` is not prose: frontmatter, ESM and JS expressions.
const NON_TEXT_NODES = new Set([
  'mdxFlowExpression',
  'mdxTextExpression',
  'mdxjsEsm',
  'toml',
  'yaml',
]);

type ContentQuery = typeof META_QUERY | typeof SEARCH_QUERY;

type MdNode = {
  type: string;
  lang?: string | null;
  value?: unknown;
  children?: Array<MdNode>;
};

const optionalString = z
  .string()
  .nullish()
  .transform((value) => value || undefined);

const stringList = z
  .array(z.string())
  .nullish()
  .transform((value) => value ?? []);

const dateString = z
  .string()
  .refine((value) => !Number.isNaN(Date.parse(value)), {
    message: 'must be a date such as 2024-01-31',
  });

const pageSchema = z.object({
  author: optionalString,
  image: optionalString,
  summary: optionalString,
  title: z.string().min(1),
});

const postSchema = pageSchema.extend({
  categories: stringList,
  draft: z
    .boolean()
    .nullish()
    .transform((value) => value ?? false),
  modifiedAt: dateString.nullish().transform((value) => value || undefined),
  publishedAt: dateString,
  summary: z.string().min(1),
  tags: stringList,
});

// Shapes of the generated modules. The app reads them through the matching
// types in src/lib/content/types.ts: keep both in sync. (The two live in
// separate TypeScript projects, so they cannot import each other.)
type PageMeta = z.output<typeof pageSchema>;

type PostMeta = z.output<typeof postSchema> & {
  readingTime: number;
  slug: string;
  wordCount: number;
};

type SearchDocument = Pick<
  PostMeta,
  'draft' | 'slug' | 'summary' | 'tags' | 'title'
> & { text: string };

const processor = createProcessor({ remarkPlugins: [remarkFrontmatter] });

const collectText = (node: MdNode, parts: Array<string>) => {
  // Diagram source is not prose either.
  if (NON_TEXT_NODES.has(node.type) || node.lang === 'mermaid') {
    return;
  }
  if (typeof node.value === 'string') {
    parts.push(node.value);
  }
  for (const child of node.children ?? []) {
    collectText(child, parts);
  }
};

const countWords = (text: string) =>
  (text.match(CJK_CHARACTER_REGEX)?.length ?? 0) +
  (text.replace(CJK_CHARACTER_REGEX, ' ').match(WORD_REGEX)?.length ?? 0);

const getContentQuery = (id: string): ContentQuery | undefined => {
  const [file, query] = id.split('?', 2);
  if (!(query && file?.endsWith(MDX_EXTENSION))) {
    return;
  }
  const params = new URLSearchParams(query);
  if (params.has(META_QUERY)) {
    return META_QUERY;
  }
  if (params.has(SEARCH_QUERY)) {
    return SEARCH_QUERY;
  }
};

const toModule = (value: unknown) =>
  `export default ${JSON.stringify(value)};\n`;

async function readContentFile(file: string) {
  const source = await readFile(file, 'utf8');
  const tree = processor.parse(source) as unknown as MdNode;
  const yamlNode = tree.children?.find((node) => node.type === 'yaml');
  const frontmatter: unknown =
    typeof yamlNode?.value === 'string' ? parseYaml(yamlNode.value) : {};

  const parts: Array<string> = [];
  collectText(tree, parts);
  const text = parts.join(' ').replace(WHITESPACE_REGEX, ' ').trim();

  return { frontmatter: frontmatter ?? {}, text };
}

function parseFrontmatter<T extends z.ZodType>(
  schema: T,
  frontmatter: unknown,
  file: string
): z.output<T> {
  const result = schema.safeParse(frontmatter);
  if (!result.success) {
    throw new Error(
      `Invalid frontmatter in ${path.relative(process.cwd(), file)}:\n${z.prettifyError(result.error)}`
    );
  }
  return result.data;
}

async function loadContentModule(
  file: string,
  query: ContentQuery,
  postsDirectory: string
) {
  const { frontmatter, text } = await readContentFile(file);

  if (path.dirname(file) !== postsDirectory) {
    const page: PageMeta = parseFrontmatter(pageSchema, frontmatter, file);
    return toModule(page);
  }

  const data = parseFrontmatter(postSchema, frontmatter, file);
  const slug = path.basename(file, MDX_EXTENSION);

  if (query === SEARCH_QUERY) {
    const document: SearchDocument = {
      draft: data.draft,
      slug,
      summary: data.summary,
      tags: data.tags,
      text,
      title: data.title,
    };
    return toModule(document);
  }

  const wordCount = countWords(text);
  const post: PostMeta = {
    ...data,
    readingTime: Math.max(1, Math.ceil(wordCount / WORDS_PER_MINUTE)),
    slug,
    wordCount,
  };
  return toModule(post);
}

type BlogContentOptions = {
  /** Folder holding the posts, relative to the project root. */
  postsDirectory: string;
  /** Options passed to `@mdx-js/rollup`. */
  mdx: MdxOptions;
};

export function blogContent(options: BlogContentOptions): Array<Plugin> {
  const postsDirectory = path.resolve(options.postsDirectory);
  const mdxPlugin = mdx(options.mdx);

  return [
    {
      enforce: 'pre',
      async load(id) {
        const query = getContentQuery(id);
        if (!query) {
          return null;
        }
        const [file = ''] = id.split('?', 1);
        return await loadContentModule(file, query, postsDirectory);
      },
      name: 'blog-content:queries',
    },
    {
      ...mdxPlugin,
      enforce: 'pre',
      // `@mdx-js/rollup` drops the query string, so it would compile the
      // `?meta`/`?search` modules above as MDX. Skip those ids.
      transform(code, id) {
        if (getContentQuery(id)) {
          return;
        }
        return mdxPlugin.transform(code, id);
      },
    },
  ];
}
