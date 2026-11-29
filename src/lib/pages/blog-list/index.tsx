import { Box, Grid, Heading, Stack, Text } from '@chakra-ui/react';

import { BlogPagination } from '@/lib/components/blog/blog-pagination';
import { PostList } from '@/lib/components/blog/post-list';
import { TagSidebar } from '@/lib/components/blog/tag-sidebar';
import type { PostMeta } from '@/lib/content/types';

type BlogListPageProps = {
  /** Set on paginated lists; tag pages show every post. */
  pagination?: { currentPage: number; totalPages: number };
  posts: Array<PostMeta>;
  /** Slug of the tag being listed, if any. */
  tag?: string;
  title: string;
  description: string;
};

const BlogListPage = ({
  description,
  pagination,
  posts,
  tag,
  title,
}: BlogListPageProps) => (
  <Stack gap="10">
    <Stack gap="2">
      <Heading as="h1" letterSpacing="tight" size="4xl">
        {title}
      </Heading>
      <Text color="fg.muted" fontSize="lg">
        {description}
      </Text>
    </Stack>
    <Grid gap="10" templateColumns={{ base: '1fr', md: '200px 1fr' }}>
      <Box
        alignSelf="start"
        display={{ base: 'none', md: 'block' }}
        position="sticky"
        top="24"
      >
        <TagSidebar activeTag={tag} />
      </Box>
      <Stack gap="10" minWidth="0">
        <PostList posts={posts} />
        {pagination ? <BlogPagination {...pagination} /> : null}
      </Stack>
    </Grid>
  </Stack>
);

export default BlogListPage;
