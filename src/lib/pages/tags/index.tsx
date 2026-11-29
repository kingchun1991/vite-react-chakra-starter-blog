import { Badge, Heading, Stack, Tag, Text, Wrap } from '@chakra-ui/react';
import { Link as RouterLink } from '@tanstack/react-router';

import { allTags } from '@/lib/content/posts';

const TagsPage = () => (
  <Stack gap="10">
    <Stack gap="2">
      <Heading as="h1" letterSpacing="tight" size="4xl">
        Tags
      </Heading>
      <Text color="fg.muted" fontSize="lg">
        {allTags.length} topics across the blog.
      </Text>
    </Stack>
    {allTags.length === 0 ? (
      <Text color="fg.muted">No tags yet.</Text>
    ) : (
      <Wrap as="ul" gap="3" listStyleType="none">
        {allTags.map((tag) => (
          <li key={tag.slug}>
            <Tag.Root asChild colorPalette="teal" size="xl" variant="surface">
              <RouterLink params={{ tag: tag.slug }} to="/tags/$tag">
                <Tag.Label>#{tag.name}</Tag.Label>
                <Tag.EndElement>
                  <Badge size="xs" variant="solid">
                    {tag.count}
                  </Badge>
                </Tag.EndElement>
              </RouterLink>
            </Tag.Root>
          </li>
        ))}
      </Wrap>
    )}
  </Stack>
);

export default TagsPage;
