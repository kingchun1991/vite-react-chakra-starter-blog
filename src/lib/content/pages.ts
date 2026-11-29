import type { MDXContent } from 'mdx/types';

import type { PageMeta } from '@/lib/content/types';

// Standalone MDX pages. Only the About page uses this module, so its content
// is bundled with that route.
const ABOUT_FILE = '/content/about/_index.mdx';

const aboutContent = import.meta.glob<MDXContent>('/content/about/_index.mdx', {
  eager: true,
  import: 'default',
});
const aboutMeta = import.meta.glob<PageMeta>('/content/about/_index.mdx', {
  eager: true,
  import: 'default',
  query: '?meta',
});

const required = <T>(modules: Record<string, T>, label: string): T => {
  const [value] = Object.values(modules);
  if (value === undefined) {
    throw new Error(`Missing ${label}: create ${ABOUT_FILE}`);
  }
  return value;
};

export const AboutContent = required(aboutContent, 'About page content');
export const aboutPage = required(aboutMeta, 'About page frontmatter');
