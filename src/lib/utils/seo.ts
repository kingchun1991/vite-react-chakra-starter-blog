import { siteConfig } from '@/site.config';

const ABSOLUTE_URL_REGEX = /^https?:\/\//u;

type SeoOptions = {
  description?: string;
  /** Cover image: absolute URL or a path under `public/`. */
  image?: string;
  modifiedTime?: string;
  /** Path of the page, e.g. `/blog/get-started`. */
  path: string;
  publishedTime?: string;
  /** Page title; the site title is appended. Omit on the home page. */
  title?: string;
  type?: 'article' | 'website';
};

type MetaTag =
  | { title: string }
  | { content: string; name: string }
  | { content: string; property: string };

/** Resolves a root-relative path against the production site URL. */
export const absoluteUrl = (pathOrUrl: string) => {
  if (ABSOLUTE_URL_REGEX.test(pathOrUrl)) {
    return pathOrUrl;
  }
  const path = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
  return `${siteConfig.url}${path === '/' ? '' : path}`;
};

/** Generated cover image, used when a page has no image of its own. */
export const getOgImageUrl = (heading: string, text?: string) => {
  const params = new URLSearchParams({ heading, template: 'color' });
  if (text) {
    params.set('text', text);
  }
  return `${siteConfig.ogImageUrl}?${params.toString()}`;
};

/**
 * `meta` and `links` for a route's `head()`. Child routes override the
 * root's meta tags with the same `name`/`property`.
 */
export const buildSeo = ({
  description = siteConfig.description,
  image,
  modifiedTime,
  path,
  publishedTime,
  title,
  type = 'website',
}: SeoOptions) => {
  const fullTitle = title ? `${title} | ${siteConfig.title}` : siteConfig.title;
  const url = absoluteUrl(path);
  const imageUrl = absoluteUrl(
    image ?? getOgImageUrl(title ?? siteConfig.title, description)
  );

  const meta: Array<MetaTag> = [
    { title: fullTitle },
    { content: description, name: 'description' },
    { content: type, property: 'og:type' },
    { content: url, property: 'og:url' },
    { content: fullTitle, property: 'og:title' },
    { content: description, property: 'og:description' },
    { content: imageUrl, property: 'og:image' },
    { content: siteConfig.title, property: 'og:site_name' },
    { content: 'summary_large_image', name: 'twitter:card' },
    { content: fullTitle, name: 'twitter:title' },
    { content: description, name: 'twitter:description' },
    { content: imageUrl, name: 'twitter:image' },
  ];

  if (publishedTime) {
    meta.push({ content: publishedTime, property: 'article:published_time' });
  }
  if (modifiedTime) {
    meta.push({ content: modifiedTime, property: 'article:modified_time' });
  }

  return {
    links: [{ href: url, rel: 'canonical' }],
    meta,
  };
};
