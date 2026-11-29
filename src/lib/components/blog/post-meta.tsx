import { Avatar, HStack, Text } from '@chakra-ui/react';

import type { PostMeta } from '@/lib/content/types';
import { formatDate, toIsoDate } from '@/lib/utils/format-date';
import { siteConfig } from '@/site.config';

type PostMetaLineProps = {
  post: PostMeta;
  showAuthor?: boolean;
};

/** "Author · Jan 31, 2024 · 4 min read" */
export const PostMetaLine = ({
  post,
  showAuthor = false,
}: PostMetaLineProps) => {
  const author = post.author ?? siteConfig.author.name;

  return (
    <HStack color="fg.muted" fontSize="sm" gap="2" wrap="wrap">
      {showAuthor ? (
        <>
          <Avatar.Root size="2xs">
            <Avatar.Image alt="" src={siteConfig.author.avatar} />
            <Avatar.Fallback name={author} />
          </Avatar.Root>
          <Text color="fg" fontWeight="medium">
            {author}
          </Text>
          <Text aria-hidden>·</Text>
        </>
      ) : null}
      <Text asChild>
        <time dateTime={toIsoDate(post.publishedAt)}>
          {formatDate(post.publishedAt)}
        </time>
      </Text>
      <Text aria-hidden>·</Text>
      <Text>{post.readingTime} min read</Text>
      {post.draft ? (
        <Text color="orange.fg" fontWeight="semibold">
          Draft
        </Text>
      ) : null}
    </HStack>
  );
};
