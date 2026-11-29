import { Box, Code, Image, Link } from '@chakra-ui/react';
import { Link as RouterLink } from '@tanstack/react-router';
import type { MDXComponents } from 'mdx/types';
import type { ComponentProps, ReactNode } from 'react';
import { isValidElement } from 'react';

import { MdxAlert } from './alert';
import { CodeBlock } from './code-block';
import { EnhancedTable } from './enhanced-table';
import { Mermaid } from './mermaid';
import { ProductCard } from './product-card';
import { RepoCard } from './repo-card';
import { TableOfContents } from './table-of-contents';
import { Timeline, TimelineItem } from './timeline';

/*
 * Maps the elements MDX generates, and the JSX components posts can use, to
 * React components. Block elements are styled by `Prose`; this map only
 * covers elements that need behavior (links, code, tables) and the custom
 * components listed at the bottom.
 */

const LANGUAGE_CLASS_REGEX = /language-(?<language>\S+)/u;
const FILE_EXTENSION_REGEX = /\.[a-z0-9]+$/iu;
const URL_SCHEME_REGEX = /^[a-z][a-z0-9+.-]*:/iu;

const LINK_STYLE = {
  color: 'teal.fg',
  textDecoration: 'underline',
  textDecorationColor: 'teal.muted',
  textUnderlineOffset: '3px',
} as const;

type HeadingTag = 'h1' | 'h2' | 'h3' | 'h4';

const AnchoredHeading = ({
  as,
  children,
  id,
}: ComponentProps<'h2'> & { as: HeadingTag }) => (
  <Box as={as} className="group" id={id}>
    {children}
    {id ? (
      <Link
        _focusVisible={{ opacity: 1 }}
        _groupHover={{ opacity: 1 }}
        aria-label="Link to this section"
        color="fg.subtle"
        href={`#${id}`}
        marginInlineStart="2"
        opacity={0}
        textDecoration="none"
      >
        #
      </Link>
    ) : null}
  </Box>
);

const MdxLink = ({ children, href = '', ...props }: ComponentProps<'a'>) => {
  const [path = '', hash] = href.split('#');

  // Same-site pages navigate on the client; files under public/ do not.
  if (path.startsWith('/') && !FILE_EXTENSION_REGEX.test(path)) {
    return (
      <Link asChild {...LINK_STYLE}>
        <RouterLink hash={hash} to={path}>
          {children}
        </RouterLink>
      </Link>
    );
  }

  const isExternal = URL_SCHEME_REGEX.test(href);
  return (
    <Link
      {...LINK_STYLE}
      {...props}
      href={href}
      rel={isExternal ? 'noopener noreferrer' : undefined}
      target={isExternal ? '_blank' : undefined}
    >
      {children}
    </Link>
  );
};

// Fenced code blocks arrive as <pre><code className="language-x">.
const MdxPre = ({ children }: ComponentProps<'pre'>) => {
  if (!isValidElement<{ children?: ReactNode; className?: string }>(children)) {
    return <pre>{children}</pre>;
  }
  const { children: code, className = '' } = children.props;
  const language =
    LANGUAGE_CLASS_REGEX.exec(className)?.groups?.language ?? 'text';
  const source = typeof code === 'string' ? code.trimEnd() : '';

  if (language === 'mermaid') {
    return <Mermaid code={source} />;
  }
  return <CodeBlock code={source} language={language} />;
};

const MdxImage = ({ alt = '', src, title }: ComponentProps<'img'>) => (
  <Image
    alt={alt}
    decoding="async"
    loading="lazy"
    src={typeof src === 'string' ? src : undefined}
    title={title}
  />
);

const MdxTable = (props: ComponentProps<'table'>) => (
  <Box borderRadius="lg" borderWidth="1px" marginY="6" overflowX="auto">
    <table {...props} />
  </Box>
);

export const mdxComponents: MDXComponents = {
  // Components available in MDX without an import:
  Alert: MdxAlert,
  a: MdxLink,
  code: ({ children }) => <Code fontSize="0.875em">{children}</Code>,
  EnhancedTable,
  h1: (props) => <AnchoredHeading as="h1" {...props} />,
  h2: (props) => <AnchoredHeading as="h2" {...props} />,
  h3: (props) => <AnchoredHeading as="h3" {...props} />,
  h4: (props) => <AnchoredHeading as="h4" {...props} />,
  Image: MdxImage,
  img: MdxImage,
  ProductCard,
  pre: MdxPre,
  RepoCard,
  TableOfContents,
  Timeline,
  TimelineItem,
  table: MdxTable,
};
