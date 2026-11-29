import { LinkBox, LinkOverlay, SimpleGrid, Text } from '@chakra-ui/react';
import { Link as RouterLink } from '@tanstack/react-router';

import type { PostMeta } from '@/lib/content/types';

type PostNavigationProps = {
  newer?: PostMeta;
  older?: PostMeta;
};

const NavCard = ({
  label,
  post,
  align,
}: {
  align: 'end' | 'start';
  label: string;
  post: PostMeta;
}) => (
  <LinkBox
    _hover={{ borderColor: 'teal.muted' }}
    borderRadius="lg"
    borderWidth="1px"
    gridColumn={align === 'end' ? { sm: '2' } : undefined}
    padding="4"
    textAlign={align}
  >
    <Text color="fg.muted" fontSize="sm">
      {label}
    </Text>
    <LinkOverlay asChild fontWeight="semibold">
      <RouterLink params={{ slug: post.slug }} to="/blog/$slug">
        {post.title}
      </RouterLink>
    </LinkOverlay>
  </LinkBox>
);

export const PostNavigation = ({ newer, older }: PostNavigationProps) => {
  if (!(newer || older)) {
    return null;
  }

  return (
    <SimpleGrid
      aria-label="More posts"
      as="nav"
      columns={{ base: 1, sm: 2 }}
      gap="4"
    >
      {older ? (
        <NavCard align="start" label="← Previous post" post={older} />
      ) : null}
      {newer ? <NavCard align="end" label="Next post →" post={newer} /> : null}
    </SimpleGrid>
  );
};
