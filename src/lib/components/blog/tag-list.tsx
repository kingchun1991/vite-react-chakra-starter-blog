import { HStack, Tag } from '@chakra-ui/react';
import { Link as RouterLink } from '@tanstack/react-router';

import { slugify } from '@/lib/utils/slugify';

type TagListProps = {
  size?: 'md' | 'sm';
  tags: Array<string>;
};

export const TagList = ({ size = 'sm', tags }: TagListProps) => {
  if (tags.length === 0) {
    return null;
  }

  return (
    <HStack as="ul" gap="2" listStyleType="none" wrap="wrap">
      {tags.map((tag) => (
        <li key={tag}>
          <Tag.Root asChild colorPalette="teal" size={size} variant="subtle">
            <RouterLink params={{ tag: slugify(tag) }} to="/tags/$tag">
              <Tag.Label>#{tag}</Tag.Label>
            </RouterLink>
          </Tag.Root>
        </li>
      ))}
    </HStack>
  );
};
