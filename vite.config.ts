import { ValidateEnv } from '@julr/vite-plugin-validate-env';
import babel from '@rolldown/plugin-babel';
import { devtools as tanstackDevtools } from '@tanstack/devtools-vite';
import { tanstackStart } from '@tanstack/react-start/plugin/vite';
import react, { reactCompilerPreset } from '@vitejs/plugin-react';
import rehypeSlug from 'rehype-slug';
import remarkFrontmatter from 'remark-frontmatter';
import remarkGfm from 'remark-gfm';
import { visualizer } from 'rollup-plugin-visualizer';
import checker from 'vite-plugin-checker';
import type { VitePWAOptions } from 'vite-plugin-pwa';
import { VitePWA } from 'vite-plugin-pwa';
import type { PluginOption } from 'vite-plus';
import { defineConfig, lazyPlugins, loadEnv } from 'vite-plus';

import { blogContent } from './plugins/blog-content';
import { remarkGithubAlerts } from './plugins/remark-github-alerts';

// Generated files (served by routes in src/routes) are prerendered explicitly;
// they are not linked with <a> from every page, so the crawler can miss them.
const GENERATED_FILES = ['/rss.xml', '/sitemap.xml'];
// Prerendering starts here and follows every internal link.
const PRERENDER_ENTRY_PAGES = ['/', ...GENERATED_FILES];
// Links to static files (images, PDFs...) are not pages: do not prerender them.
const FILE_EXTENSION_REGEX = /\.[a-z0-9]+$/iu;

const pwaOptions: Partial<VitePWAOptions> = {
  // TODO: enable if you want to enable PWA service worker
  disable: true,
  manifest: {
    background_color: '#FFFFFF',
    dir: 'ltr',
    display: 'standalone',
    lang: 'en',
    name: 'Vite React App Template',
    prefer_related_applications: false,
    short_name: 'vite-react-chakra-starter',
    start_url: '/',
    theme_color: '#FFFFFF',
  },
  pwaAssets: {
    config: true,
    disabled: false,
  },
  registerType: 'autoUpdate',
};

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const isCheckDisabled = mode === 'production' || !!process.env.VITEST;
  const env = loadEnv(mode, process.cwd(), '');
  const isReactCompilerEnabled = env.ENABLE_PLUGIN_REACT_COMPILER === 'true';

  return {
    fmt: {
      // disable vp fmt
      ignorePatterns: ['**/*'],
      singleQuote: true,
    },
    lint: {
      // disable vp check
      ignorePatterns: ['**/*'],
      options: { typeAware: true, typeCheck: true },
    },
    plugins: lazyPlugins(() => [
      tanstackDevtools({
        // Vite+ already forwards browser console output to the terminal.
        // Piping server output back to the browser as well makes every
        // console.error bounce between the two forever.
        consolePiping: { enabled: false },
      }),
      ValidateEnv(),
      ...blogContent({
        mdx: {
          rehypePlugins: [rehypeSlug],
          remarkPlugins: [remarkFrontmatter, remarkGfm, remarkGithubAlerts],
        },
        postsDirectory: 'content/blog',
      }),
      tanstackStart({
        pages: PRERENDER_ENTRY_PAGES.map((path) => ({ path })),
        prerender: {
          // Crawling finds every page. Route discovery would add `/blog/`
          // and `/tags/` (index route ids) as duplicates of `/blog`, `/tags`.
          autoStaticPathsDiscovery: false,
          // Write `/blog/foo.html` instead of `/blog/foo/index.html`, so static
          // hosts (Cloudflare Pages, Netlify, Vercel `cleanUrls`) serve
          // `/blog/foo` without redirecting to a trailing slash.
          autoSubfolderIndex: false,
          // Every page reachable through a link is prerendered, including
          // each post, tag and blog list page.
          crawlLinks: true,
          enabled: true,
          failOnError: true,
          filter: ({ path }) =>
            GENERATED_FILES.includes(path) || !FILE_EXTENSION_REGEX.test(path),
        },
        spa: {
          enabled: false,
        },
      }),
      react(),
      ...(isReactCompilerEnabled
        ? [
            babel({
              presets: [reactCompilerPreset()],
            }),
          ]
        : []),
      ...(isCheckDisabled
        ? []
        : [
            checker({
              typescript: true,
            }),
          ]),
      visualizer({ template: 'sunburst' }) as unknown as PluginOption,
      VitePWA(pwaOptions),
    ]),
    resolve: {
      tsconfigPaths: true,
    },
    staged: {
      '*.{ts,js,json,md}': ['ultracite fix'],
      'src/**/*.{js,jsx,ts,tsx,json,css,scss,md}': ['ultracite fix'],
    },
    test: {
      coverage: {
        include: ['src/lib/utils/**/**.{ts,tsx,js,jsx}'],
      },
    },
  };
});
