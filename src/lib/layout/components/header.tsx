import {
  Box,
  Container,
  Flex,
  HStack,
  IconButton,
  Link,
  Menu,
  Portal,
  Text,
} from '@chakra-ui/react';
import { Link as RouterLink } from '@tanstack/react-router';
import { LuGithub, LuMenu } from 'react-icons/lu';

import { SearchDialog } from '@/lib/components/blog/search-dialog';
import { ColorModeButton } from '@/lib/components/ui/color-mode';
import { siteConfig } from '@/site.config';

const MobileNav = () => (
  <Menu.Root>
    <Menu.Trigger asChild>
      <IconButton
        aria-label="Open navigation"
        display={{ base: 'inline-flex', md: 'none' }}
        size="sm"
        variant="ghost"
      >
        <LuMenu />
      </IconButton>
    </Menu.Trigger>
    <Portal>
      <Menu.Positioner>
        <Menu.Content minWidth="40">
          {siteConfig.navigation.map((item) => (
            <Menu.Item asChild key={item.to} value={item.to}>
              <RouterLink to={item.to}>{item.title}</RouterLink>
            </Menu.Item>
          ))}
        </Menu.Content>
      </Menu.Positioner>
    </Portal>
  </Menu.Root>
);

export const Header = () => (
  <Box
    as="header"
    backdropFilter="saturate(180%) blur(8px)"
    bg={{ _dark: 'rgba(9, 9, 11, 0.8)', base: 'rgba(255, 255, 255, 0.8)' }}
    borderBottomWidth="1px"
    position="sticky"
    top="0"
    zIndex="sticky"
  >
    <Container maxWidth="5xl">
      <Flex alignItems="center" gap="4" height="16">
        <Link
          _hover={{ color: 'teal.fg' }}
          asChild
          fontWeight="bold"
          textDecoration="none"
        >
          <RouterLink to="/">
            <Text as="span" color="teal.fg" fontSize="xl">
              ✦
            </Text>
            <Text as="span" fontSize="lg">
              {siteConfig.title}
            </Text>
          </RouterLink>
        </Link>

        <HStack
          aria-label="Main"
          as="nav"
          display={{ base: 'none', md: 'flex' }}
          gap="1"
          marginInlineStart="4"
        >
          {siteConfig.navigation.map((item) => (
            <Link
              _currentPage={{ bg: 'teal.subtle', color: 'teal.fg' }}
              _hover={{ bg: 'bg.muted', color: 'fg' }}
              asChild
              borderRadius="md"
              color="fg.muted"
              fontSize="sm"
              fontWeight="medium"
              key={item.to}
              paddingX="3"
              paddingY="1.5"
              textDecoration="none"
            >
              <RouterLink to={item.to}>{item.title}</RouterLink>
            </Link>
          ))}
        </HStack>

        <HStack gap="1" marginInlineStart="auto">
          <SearchDialog />
          <ColorModeButton />
          <IconButton
            aria-label="Source on GitHub"
            asChild
            size="sm"
            variant="ghost"
          >
            <a
              href={siteConfig.repoUrl}
              rel="noopener noreferrer"
              target="_blank"
            >
              <LuGithub />
            </a>
          </IconButton>
          <MobileNav />
        </HStack>
      </Flex>
    </Container>
  </Box>
);
