import {
  Box,
  CloseButton,
  Dialog,
  Highlight,
  IconButton,
  Input,
  InputGroup,
  Kbd,
  Portal,
  Spinner,
  Stack,
  Text,
} from '@chakra-ui/react';
import { useQuery } from '@tanstack/react-query';
import { Link as RouterLink } from '@tanstack/react-router';
import type { ChangeEvent } from 'react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { LuSearch } from 'react-icons/lu';

import { searchPosts } from '@/lib/utils/search';

const WHITESPACE_REGEX = /\s+/u;

/** Opens the dialog with Cmd+K / Ctrl+K. */
const useSearchShortcut = (setOpen: (open: boolean) => void) => {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [setOpen]);
};

type SearchResultsProps = {
  enabled: boolean;
  onNavigate: () => void;
  query: string;
};

const SearchResults = ({ enabled, onNavigate, query }: SearchResultsProps) => {
  // The index (post text) is a separate chunk, fetched on first open.
  const { data: documents, isError } = useQuery({
    enabled,
    queryFn: async () =>
      (await import('@/lib/content/search-index')).searchDocuments,
    queryKey: ['search-index'],
    staleTime: Number.POSITIVE_INFINITY,
  });

  if (isError) {
    return <Text color="fg.error">Could not load the search index.</Text>;
  }
  if (!documents) {
    return <Spinner color="teal.fg" marginX="auto" />;
  }
  if (!query.trim()) {
    return (
      <Text color="fg.muted">Type to search {documents.length} posts.</Text>
    );
  }

  const results = searchPosts(documents, query);
  if (results.length === 0) {
    return <Text color="fg.muted">No posts match “{query}”.</Text>;
  }

  const terms = query.trim().split(WHITESPACE_REGEX);
  const highlightStyles = { bg: 'teal.subtle', color: 'teal.fg', px: '0.5' };

  return (
    <Stack as="ul" gap="2" listStyleType="none">
      {results.map((result) => (
        <li key={result.slug}>
          <Box
            _focusVisible={{
              outline: '2px solid',
              outlineColor: 'teal.focusRing',
            }}
            _hover={{ bg: 'bg.muted' }}
            asChild
            borderRadius="md"
            borderWidth="1px"
            display="block"
            padding="3"
          >
            <RouterLink
              onClick={onNavigate}
              params={{ slug: result.slug }}
              to="/blog/$slug"
            >
              <Text fontWeight="semibold">
                <Highlight query={terms} styles={highlightStyles}>
                  {result.title}
                </Highlight>
              </Text>
              <Text color="fg.muted" fontSize="sm" lineClamp={2}>
                <Highlight query={terms} styles={highlightStyles}>
                  {result.excerpt ?? result.summary}
                </Highlight>
              </Text>
            </RouterLink>
          </Box>
        </li>
      ))}
    </Stack>
  );
};

export const SearchDialog = () => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const close = useCallback(() => setOpen(false), []);
  const getInitialFocus = useCallback(() => inputRef.current, []);
  const handleOpenChange = useCallback(
    (details: { open: boolean }) => setOpen(details.open),
    []
  );
  const handleQueryChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => setQuery(event.target.value),
    []
  );

  useSearchShortcut(setOpen);

  return (
    <Dialog.Root
      initialFocusEl={getInitialFocus}
      onOpenChange={handleOpenChange}
      open={open}
      placement="top"
      scrollBehavior="inside"
      size="lg"
    >
      <Dialog.Trigger asChild>
        <IconButton
          aria-label="Search posts (Ctrl+K)"
          size="sm"
          variant="ghost"
        >
          <LuSearch />
        </IconButton>
      </Dialog.Trigger>
      <Portal>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content marginX="4">
            <Dialog.Header alignItems="center" gap="2" paddingBottom="2">
              <Dialog.Title srOnly>Search posts</Dialog.Title>
              <InputGroup flex="1" startElement={<LuSearch />}>
                <Input
                  aria-label="Search posts"
                  onChange={handleQueryChange}
                  placeholder="Search posts…"
                  ref={inputRef}
                  value={query}
                />
              </InputGroup>
              <Dialog.CloseTrigger asChild position="static">
                <CloseButton size="sm" />
              </Dialog.CloseTrigger>
            </Dialog.Header>
            <Dialog.Body minHeight="24">
              <SearchResults enabled={open} onNavigate={close} query={query} />
            </Dialog.Body>
            <Dialog.Footer
              color="fg.muted"
              fontSize="xs"
              justifyContent="flex-start"
            >
              <Kbd size="sm">Esc</Kbd> to close
            </Dialog.Footer>
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root>
  );
};
