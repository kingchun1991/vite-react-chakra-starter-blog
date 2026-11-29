import { describe, expect, test } from 'vite-plus/test';

import { siteConfig } from '@/site.config';

import { absoluteUrl, buildSeo, getOgImageUrl } from './seo';

const findContent = (meta: ReturnType<typeof buildSeo>['meta'], key: string) =>
  meta.find(
    (tag) =>
      ('name' in tag && tag.name === key) ||
      ('property' in tag && tag.property === key)
  );

describe('absoluteUrl', () => {
  test('prefixes root-relative paths with the site URL', () => {
    expect(absoluteUrl('/blog')).toBe(`${siteConfig.url}/blog`);
    expect(absoluteUrl('images/a.png')).toBe(`${siteConfig.url}/images/a.png`);
    expect(absoluteUrl('/')).toBe(siteConfig.url);
  });

  test('keeps absolute URLs', () => {
    expect(absoluteUrl('https://example.com/a.png')).toBe(
      'https://example.com/a.png'
    );
  });
});

describe('getOgImageUrl', () => {
  test('encodes the heading and text', () => {
    const url = new URL(getOgImageUrl('Hello & welcome', 'Some text'));
    expect(url.searchParams.get('heading')).toBe('Hello & welcome');
    expect(url.searchParams.get('text')).toBe('Some text');
  });
});

describe('buildSeo', () => {
  test('appends the site title and sets the canonical link', () => {
    const seo = buildSeo({ path: '/blog', title: 'Blog' });
    expect(seo.meta[0]).toEqual({ title: `Blog | ${siteConfig.title}` });
    expect(seo.links).toEqual([
      { href: `${siteConfig.url}/blog`, rel: 'canonical' },
    ]);
    expect(findContent(seo.meta, 'description')).toEqual({
      content: siteConfig.description,
      name: 'description',
    });
  });

  test('uses the site title alone when no title is given', () => {
    expect(buildSeo({ path: '/' }).meta[0]).toEqual({
      title: siteConfig.title,
    });
  });

  test('adds article dates and an absolute image URL', () => {
    const seo = buildSeo({
      image: '/images/cover.png',
      path: '/blog/post',
      publishedTime: '2024-01-31',
      title: 'Post',
      type: 'article',
    });
    expect(findContent(seo.meta, 'og:image')).toEqual({
      content: `${siteConfig.url}/images/cover.png`,
      property: 'og:image',
    });
    expect(findContent(seo.meta, 'article:published_time')).toBeDefined();
    expect(findContent(seo.meta, 'article:modified_time')).toBeUndefined();
  });
});
