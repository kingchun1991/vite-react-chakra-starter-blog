import { Box, Collapsible, Icon, Text } from '@chakra-ui/react';
import type { ReactNode } from 'react';
import { LuBookOpen, LuChevronDown } from 'react-icons/lu';

/** Collapsible box around a markdown list of `#heading` links. */
export const TableOfContents = ({ children }: { children: ReactNode }) => (
  <Collapsible.Root
    aria-label="Table of contents"
    as="nav"
    bg="bg.subtle"
    borderRadius="lg"
    borderWidth="1px"
    className="not-prose"
    marginY="6"
  >
    <Collapsible.Trigger
      alignItems="center"
      cursor="pointer"
      display="flex"
      fontWeight="semibold"
      gap="2"
      paddingX="4"
      paddingY="3"
      width="full"
    >
      <Icon color="teal.fg">
        <LuBookOpen />
      </Icon>
      <Text as="span" flex="1" textAlign="start">
        Table of contents
      </Text>
      <Collapsible.Indicator
        _open={{ transform: 'rotate(180deg)' }}
        transition="transform 0.2s"
      >
        <LuChevronDown />
      </Collapsible.Indicator>
    </Collapsible.Trigger>
    <Collapsible.Content>
      <Box
        css={{
          '& li': { marginY: '1' },
          '& ul': { listStyleType: 'disc', paddingInlineStart: '5' },
          '& ul ul': { listStyleType: 'circle', marginTop: '1' },
        }}
        fontSize="md"
        paddingBottom="4"
        paddingX="4"
      >
        {children}
      </Box>
    </Collapsible.Content>
  </Collapsible.Root>
);
