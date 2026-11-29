import { Avatar, Heading, Stack, Text } from '@chakra-ui/react';

import { mdxComponents } from '@/lib/components/mdx/mdx-components';
import { Prose } from '@/lib/components/mdx/prose';
import { AboutContent, aboutPage as about } from '@/lib/content/pages';
import { siteConfig } from '@/site.config';

const AboutPage = () => (
  <Stack as="article" gap="10" marginX="auto" maxWidth="3xl">
    <Stack alignItems="center" as="header" gap="4" textAlign="center">
      <Avatar.Root size="2xl">
        <Avatar.Image alt="" src={about.image ?? siteConfig.author.avatar} />
        <Avatar.Fallback name={about.author ?? siteConfig.author.name} />
      </Avatar.Root>
      <Heading as="h1" letterSpacing="tight" size="4xl">
        {about.title}
      </Heading>
      {about.summary ? (
        <Text color="fg.muted" fontSize="lg">
          {about.summary}
        </Text>
      ) : null}
    </Stack>
    <Prose>
      <AboutContent components={mdxComponents} />
    </Prose>
  </Stack>
);

export default AboutPage;
