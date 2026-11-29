import { ButtonGroup, IconButton, Text } from '@chakra-ui/react';
import { Link as RouterLink } from '@tanstack/react-router';
import type { ReactNode } from 'react';
import { LuChevronLeft, LuChevronRight } from 'react-icons/lu';

import { getPageRange, PAGE_GAP } from '@/lib/utils/pagination';

type PageLinkProps = {
  children: ReactNode;
  label: string;
  page: number;
  selected?: boolean;
};

// Page 1 lives at /blog; later pages at /blog/page/2, /blog/page/3...
// Real links let the prerender crawler find every page.
const PageLink = ({
  children,
  label,
  page,
  selected = false,
}: PageLinkProps) => (
  <IconButton
    aria-current={selected ? 'page' : undefined}
    aria-label={label}
    asChild
    variant={selected ? 'solid' : 'ghost'}
  >
    {page === 1 ? (
      <RouterLink to="/blog">{children}</RouterLink>
    ) : (
      <RouterLink params={{ page: String(page) }} to="/blog/page/$page">
        {children}
      </RouterLink>
    )}
  </IconButton>
);

type BlogPaginationProps = {
  currentPage: number;
  totalPages: number;
};

export const BlogPagination = ({
  currentPage,
  totalPages,
}: BlogPaginationProps) => {
  if (totalPages <= 1) {
    return null;
  }

  return (
    <ButtonGroup
      aria-label="Blog pages"
      as="nav"
      colorPalette="teal"
      justifyContent="center"
      size="sm"
      width="full"
      wrap="wrap"
    >
      {currentPage > 1 ? (
        <PageLink label="Newer posts" page={currentPage - 1}>
          <LuChevronLeft />
        </PageLink>
      ) : null}
      {getPageRange(currentPage, totalPages).map((item, index) =>
        item === PAGE_GAP ? (
          // biome-ignore lint/suspicious/noArrayIndexKey: there are at most two gaps, in fixed positions
          <Text color="fg.muted" key={`gap-${index}`} paddingX="2">
            …
          </Text>
        ) : (
          <PageLink
            key={item}
            label={`Page ${item}`}
            page={item}
            selected={item === currentPage}
          >
            {item}
          </PageLink>
        )
      )}
      {currentPage < totalPages ? (
        <PageLink label="Older posts" page={currentPage + 1}>
          <LuChevronRight />
        </PageLink>
      ) : null}
    </ButtonGroup>
  );
};
