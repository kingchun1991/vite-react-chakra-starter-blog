import { Flex, Heading, HStack, Link, Stack, Text } from '@chakra-ui/react';
import { Link as RouterLink } from '@tanstack/react-router';
import { LuArrowRight, LuRss } from 'react-icons/lu';

import { PostList } from '@/lib/components/blog/post-list';
import { TagList } from '@/lib/components/blog/tag-list';
import { Button } from '@/lib/components/ui/button';
import { allPosts, allTags } from '@/lib/content/posts';
import { siteConfig } from '@/site.config';

const LATEST_POST_COUNT = 5;
const FEATURED_TAG_COUNT = 10;

const Home = () => (
  <Stack gap="14">
    <Stack as="section" gap="5" maxWidth="2xl" paddingTop={{ md: '4' }}>
      <Heading
        as="h1"
        letterSpacing="tight"
        lineHeight="1.1"
        size={{ base: '3xl', md: '5xl' }}
      >
        {siteConfig.title}
      </Heading>
      <Text color="fg.muted" fontSize={{ base: 'lg', md: 'xl' }}>
        {siteConfig.description}
      </Text>
      <HStack gap="3" wrap="wrap">
        <Button asChild colorPalette="teal">
          <RouterLink to="/blog">
            Read the blog <LuArrowRight />
          </RouterLink>
        </Button>
        <Button asChild variant="outline">
          <a href="/rss.xml">
            <LuRss /> RSS feed
          </a>
        </Button>
      </HStack>
    </Stack>

    <Stack as="section" gap="6">
      <Flex alignItems="baseline" justifyContent="space-between">
        <Heading as="h2" size="2xl">
          Latest posts
        </Heading>
        <Link asChild color="teal.fg" fontSize="sm" fontWeight="medium">
          <RouterLink to="/blog">
            All posts <LuArrowRight />
          </RouterLink>
        </Link>
      </Flex>
      <PostList posts={allPosts.slice(0, LATEST_POST_COUNT)} />
    </Stack>

    {allTags.length > 0 ? (
      <Stack as="section" gap="4">
        <Heading as="h2" size="xl">
          Topics
        </Heading>
        <TagList
          size="md"
          tags={allTags.slice(0, FEATURED_TAG_COUNT).map((tag) => tag.name)}
        />
      </Stack>
    ) : null}
  </Stack>
);

export default Home;
