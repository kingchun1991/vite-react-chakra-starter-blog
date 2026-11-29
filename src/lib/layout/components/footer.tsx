import { Box, Container, Flex, HStack, Link, Text } from '@chakra-ui/react';
import { LuGithub, LuRss } from 'react-icons/lu';

import { siteConfig } from '@/site.config';

export const Footer = () => (
  <Box as="footer" borderTopWidth="1px">
    <Container maxWidth="5xl" paddingY="8">
      <Flex
        alignItems="center"
        color="fg.muted"
        direction={{ base: 'column', md: 'row' }}
        fontSize="sm"
        gap="4"
        justifyContent="space-between"
      >
        <Text>
          © {new Date().getFullYear()} {siteConfig.author.name}. Built with
          Vite, TanStack Start and Chakra UI.
        </Text>
        <HStack gap="4">
          <Link _hover={{ color: 'teal.fg' }} color="fg.muted" href="/rss.xml">
            <LuRss /> RSS
          </Link>
          <Link
            _hover={{ color: 'teal.fg' }}
            color="fg.muted"
            href={siteConfig.repoUrl}
            rel="noopener noreferrer"
            target="_blank"
          >
            <LuGithub /> Source
          </Link>
        </HStack>
      </Flex>
    </Container>
  </Box>
);
