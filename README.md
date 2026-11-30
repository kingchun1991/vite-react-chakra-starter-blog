# Vite React Chakra Starter Blog

A blog template built with **Vite**, **TanStack Start**, **Chakra UI v3**, **TypeScript** and **MDX**. It brings the blog features of [nextjs-chakra-starter-blog](https://github.com/kingchun1991/nextjs-chakra-starter-blog) to [vite-react-chakra-starter](https://github.com/agustinusnathaniel/vite-react-chakra-starter): every page is prerendered to static HTML at build time, so `dist/client` can be deployed to Cloudflare Pages, Netlify, Vercel or any static host, with no server.

## Features

- 📝 **MDX posts** in `content/blog/*.mdx`, with frontmatter validated at build time
- 🧩 **Components in MDX** without imports: `Alert`, `TableOfContents`, `EnhancedTable`, `Timeline`, `ProductCard`, `RepoCard`
- 🎨 **Markdown styling** with Chakra UI: GFM tables, task lists, footnotes, syntax-highlighted code with a copy button, Mermaid diagrams, GitHub-style `> [!NOTE]` callouts, heading anchors
- 🏷️ **Blog pages**: paginated list (`/blog`, `/blog/page/2`), tag pages (`/tags/<tag>`), reading time, previous/next post
- 🔍 **Search** across all posts (<kbd>Ctrl</kbd>/<kbd>⌘</kbd> + <kbd>K</kbd>); the index is a separate chunk loaded on first use
- 📰 **RSS** (`/rss.xml`) and **sitemap** (`/sitemap.xml`) generated at build time
- 🤖 **SEO**: canonical links, Open Graph/Twitter tags and generated cover images per page
- 💬 **Comments** with [giscus](https://giscus.app) (optional)
- ⚡ **Code splitting**: post lists only ship frontmatter; each post body is its own chunk
- 🌗 Light/dark mode, responsive layout

## Writing posts

Create `content/blog/<slug>.mdx`; it is served at `/blog/<slug>`:

```mdx
---
title: 'Hello world'
summary: 'Shown in post lists, search results, RSS and link previews.'
publishedAt: '2026-01-31'
modifiedAt: '2026-02-02' # optional
tags: ['Notes'] # optional, each gets a /tags page
categories: ['Guides'] # optional
author: 'Frank O' # optional, defaults to siteConfig.author
image: '/images/cover.png' # optional, otherwise a cover is generated
draft: false # optional, drafts only show in `pnpm dev`
---

Markdown and JSX, e.g. <Alert status="info" title="Heads up">Text</Alert>
```

The About page lives in `content/about/_index.mdx`. Site-wide settings (title, description, production URL, author, navigation, posts per page, giscus) are in [`src/site.config.ts`](src/site.config.ts).

### How content is built

[`plugins/blog-content.ts`](plugins/blog-content.ts) is a small Vite plugin around `@mdx-js/rollup`:

| Import | Result | Used by |
|--------|--------|---------|
| `post.mdx` | compiled React component | the post page (lazy, one chunk per post) |
| `post.mdx?meta` | validated frontmatter + reading time | post lists, tags, RSS, sitemap |
| `post.mdx?search` | plain text of the post | the search dialog (lazy) |

`src/lib/content/posts.ts` reads them with `import.meta.glob`, so new files are picked up and edits hot-reload in dev.

## Tech Stack

| Category | Technology | Version | Purpose |
|----------|-----------|---------|---------|
| Build Tool | Vite (Rolldown) | 7.1.20 | Fast dev server and optimized builds |
| Framework | React | 19.2.0 | UI library |
| Language | TypeScript | 5.9.3 | Type safety |
| Routing | TanStack Router | 1.139.12 | File-based routing with type safety |
| UI Library | Chakra UI | 3.30.0 | Component system |
| Content | MDX (`@mdx-js/rollup`) | 3.1 | Blog posts compiled at build time |
| State Management | TanStack Query | 5.90.11 | Server state management |
| Testing | Vitest | 4.0.14 | Unit and integration testing |
| Linting/Formatting | Biome | 2.3.2 | Code quality and formatting |
| Package Manager | pnpm | 10.24.0 | Fast, disk-efficient package management |

## Architecture Overview

```mermaid
graph TB
    subgraph "Entry Point"
        A[src/router.tsx - getRouter] --> B[Start Client Hydration]
    end
    
    subgraph "Document Shell - __root.tsx"
        B --> C[html / head / body]
        C --> D[HeadContent - meta and links]
        C --> E[Provider - Chakra UI Theme]
        E --> F[QueryClientProvider]
    end
    
    subgraph "Routing Layer"
        F --> G[Outlet - Route Content]
        G --> H[Route Tree - Auto-generated]
        H --> I[Page Components]
    end
    
    subgraph "Component Architecture"
        E --> J[Layout Component]
        J --> K[Header]
        J --> L[Footer]
        J --> M[Page Content]
        M --> N[UI Components]
        N --> O[Chakra UI Primitives]
    end
    
    subgraph "Supporting Systems"
        P[Theme System] --> E
        Q[Color Mode Provider] --> E
        R[Query Client] --> F
        S[Route Generation] --> H
    end
    
    style A fill:#e1f5ff
    style B fill:#e1f5ff
    style C fill:#fff4e1
    style J fill:#fff4e1
    style P fill:#e8f5e9
    style Q fill:#e8f5e9
```

## Repository Structure

```
vite-react-chakra-starter-blog/
├── content/
│   ├── blog/*.mdx               # Blog posts (file name = URL slug)
│   └── about/_index.mdx         # About page
├── plugins/
│   ├── blog-content.ts          # MDX compile + ?meta/?search modules
│   └── remark-github-alerts.ts  # `> [!NOTE]` blockquotes → <Alert>
├── public/                      # Static assets, _headers, 404.html, robots.txt
├── src/
│   ├── site.config.ts           # Site title, URL, author, navigation, giscus
│   ├── router.tsx               # Router factory (getRouter)
│   ├── routes/                  # File routes: /, /blog, /blog/$slug,
│   │                            # /blog/page/$page, /tags, /tags/$tag,
│   │                            # /about, /rss.xml, /sitemap.xml
│   ├── routeTree.gen.ts         # Auto-generated route tree (DO NOT EDIT)
│   └── lib/
│       ├── content/             # Post lists, tags, search index, About page
│       ├── components/
│       │   ├── blog/            # Post cards, tag list, pagination, search, share, giscus
│       │   ├── mdx/             # Prose styles and components available in MDX
│       │   └── ui/              # Chakra UI snippets (button, color-mode, provider)
│       ├── layout/              # Layout, Header, Footer
│       ├── pages/               # Page components (home, blog-list, blog-post, tags, about, 404)
│       ├── services/            # Query client
│       ├── styles/theme/        # Chakra UI theme
│       └── utils/               # Pure helpers (SEO, feeds, pagination, search, dates) + tests
├── vite.config.ts               # Plugins, MDX options, prerender settings
└── package.json
```

## Getting Started

### Prerequisites

- Node.js ^24.15.x
- pnpm 12.6.0

### Installation

```bash
# Clone or use template
npx degit kingchun1991/vite-react-chakra-starter-blog <app_name>
cd <app_name>

# Install dependencies
pnpm install

# Start development server
pnpm dev
```

The development server runs on `http://localhost:5173` (Vite's default).

## Development Workflows

### Running the Application

```bash
# Development server with hot reload
pnpm dev

# Production build preview
pnpm build
pnpm serve
```

### Code Quality

```bash
# Check code style and linting
pnpm biome:check

# Auto-fix issues
pnpm biome:fix

# Type checking
pnpm type:check

# Run all checks (lint, type, test)
pnpm check:turbo
```

### Testing

```bash
# Run tests once
pnpm test

# Run tests with UI
pnpm test:ui

# Run tests with coverage
pnpm test:coverage
```

### Building

```bash
# Production build
pnpm build

# Output directory: dist/client
```

## Key Dependencies and Their Roles

### Core Framework

- **@tanstack/react-router**: File-based routing with type safety. Routes are defined in `src/routes/` and automatically generate a type-safe route tree.
- **@tanstack/react-query**: Server state management. Configured in `src/lib/services/constants.ts`.
- **@chakra-ui/react**: Component library with design tokens. Theme configured in `src/lib/styles/theme/`.

### Development Tools

- **@tanstack/react-start**: React framework with file-based routing, a document shell, and static prerendering. Its Vite plugin (`@tanstack/react-start/plugin/vite`) generates the route tree and prerenders routes to `dist/client`.
- **@tanstack/devtools-vite**: Development tools for debugging Router and Query.
- **vite-plugin-checker**: TypeScript type checking during development (disabled in production).
- **vite-tsconfig-paths**: Enables TypeScript path aliases (`@/*`) in Vite.

### Build Configuration

- **rolldown-vite**: Experimental Vite build using Rolldown (Rust-based bundler) for faster builds.
- **vite-plugin-pwa**: PWA support (currently disabled, see `vite.config.ts`).

## Configuration Files

| File | Purpose |
|------|---------|
| `vite.config.ts` | Vite build configuration, plugins, dev server settings |
| `vitest.config.ts` | Test runner configuration, coverage settings |
| `tsconfig.json` | TypeScript compiler options, path aliases |
| `biome.json` | Linting rules, formatting preferences, file patterns |
| `commitlint.config.ts` | Commit message conventions (Conventional Commits) |
| `turbo.json` | Task dependencies and caching for CI/CD |

## Path Aliases

The project uses TypeScript path aliases configured in `tsconfig.json`:

- `@/*` → `src/*`

Example: `import { Button } from '@/lib/components/ui/button'`

## Deployment

### Build Output

- **Command**: `pnpm build`
- **Output Directory**: `dist/client`

The build prerenders the site with TanStack Start: it starts at `/`, follows every internal link and writes one HTML file per page (`/blog/get-started` → `dist/client/blog/get-started.html`), plus `rss.xml` and `sitemap.xml`. A link to a missing page fails the build. Unknown URLs get the static `404.html`, so no SPA rewrites are needed.

Before going live, set `url` in `src/site.config.ts` to your domain (canonical links, Open Graph tags, RSS and the sitemap use it) and update the `Sitemap` line in `public/robots.txt`.

### Cloudflare

`wrangler.toml` deploys `dist/client` as a Worker with static assets. Create a Worker from the repository with build command `pnpm build` and deploy command `npx wrangler deploy`, or deploy from your machine:

```bash
pnpm build
pnpm dlx wrangler deploy
```

For Cloudflare Pages instead, create a Pages project with build command `pnpm build` and output directory `dist/client` (Pages ignores `wrangler.toml`), or run `pnpm dlx wrangler pages deploy dist/client`.

Keep `.nvmrc` equal to `devEngines.runtime.version` in `package.json`. Cloudflare installs the Node version from `.nvmrc`, and npm (so `npx wrangler deploy`) refuses to run on any other version.

Security headers come from `public/_headers`.

### Other hosts

- **Vercel**: `vercel.json` (`cleanUrls` serves `/blog/foo` from `blog/foo.html`)
- **Netlify**: `netlify.toml`
- **Nixpacks**: `nixpacks.toml`

The Content-Security-Policy in all three allows `https://giscus.app` for comments; remove it if you do not use giscus.

## Common Development Tasks

### Adding a New Route

1. Create a file in `src/routes/` (e.g., `src/routes/about.tsx`)
2. Use `createFileRoute` to define the route
3. The route tree is auto-generated on save

```tsx
import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/about')({
  component: About,
});
```

### Adding a New Page Component

1. Create a directory in `src/lib/pages/`
2. Create `index.tsx` with the page component
3. Import and use in route file

### Adding a New UI Component

1. Create component in `src/lib/components/ui/` or appropriate subdirectory
2. Follow existing patterns (forwardRef for DOM components, proper TypeScript types)
3. Export from component file

### Modifying Theme

Edit `src/lib/styles/theme/index.ts` to customize Chakra UI tokens, colors, and design system values.

## Adding a Post Component

1. Create the component in `src/lib/components/mdx/` and give its root the `not-prose` class so the Markdown styles in `prose.tsx` leave it alone.
2. Add it to the map in `src/lib/components/mdx/mdx-components.tsx`.
3. Use it in any `.mdx` file without importing it.

## References

- [Vite Documentation](https://vitejs.dev)
- [MDX Documentation](https://mdxjs.com)
- [TanStack Start Static Prerendering](https://tanstack.com/start/latest/docs/framework/react/static-prerendering)
- [Chakra UI Documentation](https://chakra-ui.com/)
- [TanStack Router Documentation](https://tanstack.com/router)
- [TanStack Query Documentation](https://tanstack.com/query)
- [TypeScript Documentation](https://www.typescriptlang.org)
