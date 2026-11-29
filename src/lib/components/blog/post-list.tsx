import { Stack, Text } from '@chakra-ui/react';

import { PostCard } from '@/lib/components/blog/post-card';
import type { PostMeta } from '@/lib/content/types';

export const PostList = ({ posts }: { posts: Array<PostMeta> }) => {
  if (posts.length === 0) {
    return <Text color="fg.muted">No posts yet.</Text>;
  }

  return (
    <Stack gap="6">
      {posts.map((post) => (
        <PostCard key={post.slug} post={post} />
      ))}
    </Stack>
  );
};
