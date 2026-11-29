import {
  Box,
  Heading,
  Image,
  Link,
  Separator,
  Skeleton,
  Stack,
  Text,
} from '@chakra-ui/react';
import { Link as RouterLink } from '@tanstack/react-router';
import { Suspense, use } from 'react';
import { LuArrowLeft } from 'react-icons/lu';

import { GiscusComments } from '@/lib/components/blog/giscus-comments';
import { PostMetaLine } from '@/lib/components/blog/post-meta';
import { PostNavigation } from '@/lib/components/blog/post-navigation';
import { ShareButtons } from '@/lib/components/blog/share-buttons';
import { TagList } from '@/lib/components/blog/tag-list';
import { mdxComponents } from '@/lib/components/mdx/mdx-components';
import { Prose } from '@/lib/components/mdx/prose';
import { getAdjacentPosts, loadPostContent } from '@/lib/content/posts';
import type { PostMeta } from '@/lib/content/types';
import { formatDate, toIsoDate } from '@/lib/utils/format-date';

// The route loader has already loaded the post, so this does not suspend
// during prerendering or client navigation. While hydrating, React keeps
// the prerendered HTML until the post's chunk arrives.
const PostBody = ({ slug }: { slug: string }) => {
  const Content = use(loadPostContent(slug));
  return <Content components={mdxComponents} />;
};

const PostBodyFallback = () => (
  <Stack gap="4">
    <Skeleton height="5" />
    <Skeleton height="5" />
    <Skeleton height="5" width="80%" />
  </Stack>
);

const BlogPostPage = ({ post }: { post: PostMeta }) => {
  const { newer, older } = getAdjacentPosts(post.slug);

  return (
    <Stack as="article" gap="10" marginX="auto" maxWidth="3xl">
      <Stack as="header" gap="4">
        <Link asChild color="fg.muted" fontSize="sm" width="fit-content">
          <RouterLink to="/blog">
            <LuArrowLeft /> All posts
          </RouterLink>
        </Link>
        {post.categories.length > 0 ? (
          <Text
            color="teal.fg"
            fontSize="sm"
            fontWeight="semibold"
            letterSpacing="wide"
            textTransform="uppercase"
          >
            {post.categories.join(' · ')}
          </Text>
        ) : null}
        <Heading
          as="h1"
          letterSpacing="tight"
          lineHeight="1.15"
          size={{ base: '3xl', md: '4xl' }}
        >
          {post.title}
        </Heading>
        <Text color="fg.muted" fontSize="xl">
          {post.summary}
        </Text>
        <PostMetaLine post={post} showAuthor />
        {post.modifiedAt && post.modifiedAt !== post.publishedAt ? (
          <Text color="fg.muted" fontSize="sm">
            Updated{' '}
            <time dateTime={toIsoDate(post.modifiedAt)}>
              {formatDate(post.modifiedAt)}
            </time>
          </Text>
        ) : null}
      </Stack>

      {post.image ? (
        <Image alt="" borderRadius="xl" src={post.image} width="full" />
      ) : null}

      <Prose>
        <Suspense fallback={<PostBodyFallback />}>
          <PostBody slug={post.slug} />
        </Suspense>
      </Prose>

      <Stack as="footer" gap="8">
        <Separator />
        <Box
          display="flex"
          flexWrap="wrap"
          gap="4"
          justifyContent="space-between"
        >
          <TagList size="md" tags={post.tags} />
          <ShareButtons path={`/blog/${post.slug}`} title={post.title} />
        </Box>
        <PostNavigation newer={newer} older={older} />
        <GiscusComments />
      </Stack>
    </Stack>
  );
};

export default BlogPostPage;
