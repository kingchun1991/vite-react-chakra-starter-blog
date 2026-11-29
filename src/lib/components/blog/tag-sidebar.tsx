import { Badge, Heading, Link, Stack } from '@chakra-ui/react';
import { Link as RouterLink } from '@tanstack/react-router';

import { allPosts, allTags } from '@/lib/content/posts';

type TagSidebarProps = {
  /** Slug of the tag being viewed; `undefined` on the full blog list. */
  activeTag?: string;
};

const linkStyle = {
  _hover: { bg: 'bg.muted' },
  alignItems: 'center',
  borderRadius: 'md',
  display: 'flex',
  justifyContent: 'space-between',
  paddingX: '3',
  paddingY: '1.5',
  textDecoration: 'none',
} as const;

export const TagSidebar = ({ activeTag }: TagSidebarProps) => (
  <Stack aria-label="Tags" as="nav" gap="1">
    <Heading as="h2" marginBottom="2" paddingX="3" size="sm">
      Tags
    </Heading>
    <Link
      asChild
      {...linkStyle}
      bg={activeTag ? undefined : 'teal.subtle'}
      color={activeTag ? 'fg' : 'teal.fg'}
    >
      <RouterLink to="/blog">
        All posts <Badge variant="outline">{allPosts.length}</Badge>
      </RouterLink>
    </Link>
    {allTags.map((tag) => {
      const isActive = tag.slug === activeTag;
      return (
        <Link
          asChild
          key={tag.slug}
          {...linkStyle}
          bg={isActive ? 'teal.subtle' : undefined}
          color={isActive ? 'teal.fg' : 'fg'}
        >
          <RouterLink params={{ tag: tag.slug }} to="/tags/$tag">
            {tag.name} <Badge variant="outline">{tag.count}</Badge>
          </RouterLink>
        </Link>
      );
    })}
  </Stack>
);
