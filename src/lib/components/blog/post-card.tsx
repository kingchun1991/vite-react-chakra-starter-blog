import {
  AspectRatio,
  Box,
  Flex,
  Heading,
  Image,
  LinkBox,
  LinkOverlay,
  Stack,
  Text,
} from '@chakra-ui/react';
import { Link as RouterLink } from '@tanstack/react-router';

import { PostMetaLine } from '@/lib/components/blog/post-meta';
import { TagList } from '@/lib/components/blog/tag-list';
import { getCoverImage } from '@/lib/content/posts';
import type { PostMeta } from '@/lib/content/types';

const OG_IMAGE_RATIO = 1200 / 630;

export const PostCard = ({ post }: { post: PostMeta }) => (
  <LinkBox
    _hover={{ borderColor: 'teal.muted', boxShadow: 'md' }}
    as="article"
    borderRadius="xl"
    borderWidth="1px"
    overflow="hidden"
    transition="border-color 0.2s, box-shadow 0.2s"
  >
    <Flex direction={{ base: 'column', sm: 'row' }}>
      <Box
        alignSelf={{ sm: 'center' }}
        flexShrink={0}
        paddingInlineStart={{ sm: '4' }}
        paddingY={{ sm: '4' }}
        width={{ base: 'full', md: '72', sm: '56' }}
      >
        {/* Open Graph proportions, so generated covers are not cropped. */}
        <AspectRatio ratio={OG_IMAGE_RATIO}>
          <Image
            alt=""
            bg="bg.muted"
            borderRadius={{ sm: 'md' }}
            loading="lazy"
            objectFit="cover"
            src={getCoverImage(post)}
          />
        </AspectRatio>
      </Box>
      <Stack gap="2" padding="5">
        <PostMetaLine post={post} />
        <Heading as="h2" lineHeight="short" size="lg">
          <LinkOverlay asChild>
            <RouterLink params={{ slug: post.slug }} to="/blog/$slug">
              {post.title}
            </RouterLink>
          </LinkOverlay>
        </Heading>
        <Text color="fg.muted" lineClamp={2}>
          {post.summary}
        </Text>
        <Box marginTop="1">
          <TagList tags={post.tags} />
        </Box>
      </Stack>
    </Flex>
  </LinkBox>
);
