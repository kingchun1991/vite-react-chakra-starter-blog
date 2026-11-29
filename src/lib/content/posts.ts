import type { MDXContent } from 'mdx/types';

import type { PostMeta } from '@/lib/content/types';
import { getOgImageUrl } from '@/lib/utils/seo';
import { slugify } from '@/lib/utils/slugify';

const POSTS_DIRECTORY = '/content/blog/';

// Frontmatter only (see plugins/blog-content.ts): small, bundled with the app.
const metaModules = import.meta.glob<PostMeta>('/content/blog/*.mdx', {
  eager: true,
  import: 'default',
  query: '?meta',
});

// Post bodies: one lazily loaded chunk per post.
const contentModules = import.meta.glob<MDXContent>('/content/blog/*.mdx', {
  import: 'default',
});

// Drafts show up in `vp dev` and are left out of production builds.
const isVisible = (post: PostMeta) => import.meta.env.DEV || !post.draft;

const byNewest = (a: PostMeta, b: PostMeta) =>
  Date.parse(b.publishedAt) - Date.parse(a.publishedAt);

/** Published posts, newest first. */
export const allPosts: Array<PostMeta> = Object.values(metaModules)
  .filter(isVisible)
  .sort(byNewest);

export const getPost = (slug: string) =>
  allPosts.find((post) => post.slug === slug);

/** The post's `image`, or a generated cover with its title and summary. */
export const getCoverImage = (post: PostMeta) =>
  post.image ?? getOgImageUrl(post.title, post.summary);

/** Previous/next posts in publication order, for the post footer. */
export const getAdjacentPosts = (slug: string) => {
  const index = allPosts.findIndex((post) => post.slug === slug);
  return {
    newer: index > 0 ? allPosts[index - 1] : undefined,
    older: index >= 0 ? allPosts[index + 1] : undefined,
  };
};

export type TagSummary = {
  count: number;
  name: string;
  slug: string;
};

const collectTags = (posts: Array<PostMeta>) => {
  const tags = new Map<string, TagSummary>();
  for (const post of posts) {
    for (const name of post.tags) {
      const slug = slugify(name);
      const tag = tags.get(slug);
      if (tag) {
        tag.count += 1;
      } else {
        tags.set(slug, { count: 1, name, slug });
      }
    }
  }
  return [...tags.values()].sort(
    (a, b) => b.count - a.count || a.name.localeCompare(b.name)
  );
};

/** Every tag with its post count, most used first. */
export const allTags: Array<TagSummary> = collectTags(allPosts);

export const getTag = (slug: string) =>
  allTags.find((tag) => tag.slug === slug);

export const getPostsByTag = (tagSlug: string) =>
  allPosts.filter((post) => post.tags.some((tag) => slugify(tag) === tagSlug));

type TrackedPromise<T> = Promise<T> & { status?: 'fulfilled'; value?: T };

const contentCache = new Map<string, TrackedPromise<MDXContent>>();

/**
 * Loads the compiled MDX component of a post. Call it from the route loader
 * so the chunk is ready before render, then read it with React's `use()`.
 * The promise is cached per slug and marked as fulfilled once loaded, which
 * lets `use()` return the component without suspending again.
 */
export const loadPostContent = (slug: string): Promise<MDXContent> => {
  const cached = contentCache.get(slug);
  if (cached) {
    return cached;
  }

  const load = contentModules[`${POSTS_DIRECTORY}${slug}.mdx`];
  if (!load) {
    return Promise.reject(new Error(`No post found for slug "${slug}"`));
  }

  const promise: TrackedPromise<MDXContent> = load();
  promise.then(
    (value) => {
      promise.status = 'fulfilled';
      promise.value = value;
    },
    () => {
      // A failed chunk load is not cached, so the next visit retries it.
      contentCache.delete(slug);
    }
  );
  contentCache.set(slug, promise);
  return promise;
};
