import type { SystemStyleObject } from '@chakra-ui/react';
import { chakra } from '@chakra-ui/react';

/**
 * Selector for markdown elements, skipping anything inside `.not-prose`.
 * `:where()` keeps specificity at zero, so components can override it.
 */
const md = (selector: string) =>
  `& :where(${selector}):not(:where(.not-prose, .not-prose *))`;

// Typed up front: computed selector keys would otherwise widen to `string`.
const markdownStyles: Record<string, SystemStyleObject> = {
  '& > :first-child': { marginTop: 0 },
  [md('p')]: { marginY: '1.15em' },
  [md('h1, h2, h3, h4, h5, h6')]: {
    color: 'fg',
    fontWeight: 'bold',
    letterSpacing: 'tight',
    lineHeight: '1.3',
    scrollMarginTop: '24',
  },
  [md('h1')]: {
    fontSize: '1.875em',
    marginBottom: '0.6em',
    marginTop: '1.6em',
  },
  [md('h2')]: { fontSize: '1.5em', marginBottom: '0.6em', marginTop: '1.6em' },
  [md('h3')]: { fontSize: '1.25em', marginBottom: '0.5em', marginTop: '1.5em' },
  [md('h4, h5, h6')]: {
    fontSize: '1em',
    marginBottom: '0.5em',
    marginTop: '1.5em',
  },
  [md('strong')]: { fontWeight: 'semibold' },
  [md('del')]: { color: 'fg.muted' },
  [md('ul, ol')]: { marginY: '1.15em', paddingInlineStart: '1.5em' },
  [md('ul')]: { listStyleType: 'disc' },
  [md('ol')]: { listStyleType: 'decimal' },
  [md('ul ul')]: { listStyleType: 'circle' },
  [md('li')]: { marginY: '0.35em' },
  [md('li > ul, li > ol')]: { marginY: '0.35em' },
  [md('li::marker')]: { color: 'fg.muted' },
  // GFM task lists: `- [x] done`
  [md('li:has(> input[type="checkbox"])')]: { listStyleType: 'none' },
  [md('input[type="checkbox"]')]: { marginInlineEnd: '0.5em' },
  [md('blockquote')]: {
    borderColor: 'teal.muted',
    borderInlineStartWidth: '4px',
    color: 'fg.muted',
    fontStyle: 'italic',
    marginY: '1.5em',
    paddingInlineStart: '1em',
  },
  [md('hr')]: { borderColor: 'border', marginY: '2.5em' },
  [md('img')]: { borderRadius: 'lg', height: 'auto', marginY: '1.5em' },
  [md('table')]: {
    borderCollapse: 'collapse',
    fontSize: '0.9em',
    width: 'full',
  },
  [md('th, td')]: {
    borderBottomWidth: '1px',
    borderColor: 'border',
    paddingX: '3',
    paddingY: '2',
    textAlign: 'start',
    verticalAlign: 'top',
  },
  [md('thead th')]: { bg: 'bg.muted', fontWeight: 'semibold' },
  [md('tbody tr:hover')]: { bg: 'bg.subtle' },
  [md('kbd')]: {
    borderRadius: 'sm',
    borderWidth: '1px',
    fontFamily: 'mono',
    fontSize: '0.85em',
    paddingX: '1',
  },
  // GFM footnotes
  [md('section[data-footnotes]')]: {
    borderTopWidth: '1px',
    color: 'fg.muted',
    fontSize: '0.875em',
    marginTop: '3em',
  },
};

/**
 * Typography for rendered MDX. Custom MDX components add the `not-prose`
 * class to opt out and style themselves.
 */
export const Prose = chakra('div', {
  base: {
    color: 'fg',
    fontSize: { base: 'md', md: 'lg' },
    lineHeight: '1.75',
    maxWidth: 'full',
    overflowWrap: 'break-word',
    ...markdownStyles,
  },
});
