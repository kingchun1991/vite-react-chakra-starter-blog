/**
 * Site-wide settings for the blog. Edit this file first when you start a new
 * blog from the template.
 */

interface NavItem {
  title: string;
  to: '/about' | '/blog' | '/tags';
}

interface GiscusConfig {
  /** Discussion category, e.g. `General`. */
  category: string;
  categoryId: string;
  /** Turn on once the ids below are filled in from https://giscus.app */
  enabled: boolean;
  /** `owner/repo` with GitHub Discussions enabled. */
  repo: `${string}/${string}`;
  repoId: string;
}

export interface SiteConfig {
  author: { avatar: string; name: string };
  description: string;
  giscus: GiscusConfig;
  /** BCP 47 language tag of the content, e.g. `en` or `zh-TW`. */
  language: string;
  navigation: Array<NavItem>;
  /** Cover image service used when a post has no `image` in its frontmatter. */
  ogImageUrl: string;
  postsPerPage: number;
  repoUrl: string;
  title: string;
  /** Production URL without a trailing slash; used for canonical links, RSS and the sitemap. */
  url: string;
}

export const siteConfig: SiteConfig = {
  author: {
    avatar: '/images/avatar.png',
    name: 'Frank O',
  },
  description:
    'A blog template built with Vite, TanStack Start, Chakra UI, TypeScript and MDX, prerendered to static HTML for Cloudflare Pages and other static hosts.',
  giscus: {
    category: 'General',
    categoryId: '',
    enabled: false,
    repo: 'kingchun1991/vite-react-chakra-starter-blog',
    repoId: '',
  },
  language: 'en',
  navigation: [
    { title: 'Blog', to: '/blog' },
    { title: 'Tags', to: '/tags' },
    { title: 'About', to: '/about' },
  ],
  ogImageUrl: 'https://og.sznm.dev/api/generate',
  postsPerPage: 5,
  repoUrl: 'https://github.com/kingchun1991/vite-react-chakra-starter-blog',
  title: 'Vite Chakra Blog',
  url: 'https://vite-react-chakra-starter-blog.pages.dev',
};
