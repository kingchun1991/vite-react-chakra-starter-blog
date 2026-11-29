/**
 * Turns GitHub-style alert blockquotes into `<Alert>` MDX elements:
 *
 *   > [!NOTE]
 *   > Highlights information that users should take into account.
 *
 * Supported markers: NOTE, TIP, IMPORTANT, WARNING, CAUTION. Other
 * blockquotes are left untouched. `<Alert>` is resolved through the MDX
 * components map in `src/lib/components/mdx/mdx-components.tsx`.
 */

type MdNode = {
  type: string;
  value?: unknown;
  children?: Array<MdNode>;
  [key: string]: unknown;
};

type AlertKind = 'caution' | 'important' | 'note' | 'tip' | 'warning';

const ALERT_MARKER_REGEX =
  /^\[!(?<kind>NOTE|TIP|IMPORTANT|WARNING|CAUTION)\][ \t]*(?:\r?\n)?/iu;

const ALERTS: Record<
  AlertKind,
  { colorPalette?: string; status: string; title: string }
> = {
  caution: { status: 'error', title: 'Caution' },
  important: { colorPalette: 'purple', status: 'info', title: 'Important' },
  note: { status: 'info', title: 'Note' },
  tip: { status: 'success', title: 'Tip' },
  warning: { status: 'warning', title: 'Warning' },
};

const attribute = (name: string, value: string): MdNode => ({
  name,
  type: 'mdxJsxAttribute',
  value,
});

const toAlert = (blockquote: MdNode): MdNode | undefined => {
  const [firstParagraph, ...rest] = blockquote.children ?? [];
  if (firstParagraph?.type !== 'paragraph') {
    return;
  }

  const [lead, ...inline] = firstParagraph.children ?? [];
  if (lead?.type !== 'text' || typeof lead.value !== 'string') {
    return;
  }

  const match = ALERT_MARKER_REGEX.exec(lead.value);
  const kind = match?.groups?.kind?.toLowerCase() as AlertKind | undefined;
  if (!(match && kind)) {
    return;
  }

  const remainder = lead.value.slice(match[0].length);
  let paragraphChildren = remainder
    ? [{ ...lead, value: remainder }, ...inline]
    : inline;
  // `[!NOTE]` followed by two trailing spaces leaves a hard line break.
  if (paragraphChildren[0]?.type === 'break') {
    paragraphChildren = paragraphChildren.slice(1);
  }

  const { colorPalette, status, title } = ALERTS[kind];
  const attributes = [attribute('status', status), attribute('title', title)];
  if (colorPalette) {
    attributes.push(attribute('colorPalette', colorPalette));
  }

  return {
    attributes,
    children: paragraphChildren.length
      ? [{ ...firstParagraph, children: paragraphChildren }, ...rest]
      : rest,
    name: 'Alert',
    position: blockquote.position,
    type: 'mdxJsxFlowElement',
  };
};

const transformAlerts = (node: MdNode) => {
  if (!node.children) {
    return;
  }
  node.children = node.children.map((child) => {
    transformAlerts(child);
    return child.type === 'blockquote' ? (toAlert(child) ?? child) : child;
  });
};

export const remarkGithubAlerts = () => (tree: MdNode) => {
  transformAlerts(tree);
};
