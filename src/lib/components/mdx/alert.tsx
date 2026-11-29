import { Alert } from '@chakra-ui/react';
import type { ReactNode } from 'react';

type MdxAlertProps = {
  children?: ReactNode;
  colorPalette?: string;
  /** Emoji or short text shown instead of the status icon. */
  icon?: string;
  status?: 'error' | 'info' | 'neutral' | 'success' | 'warning';
  title?: string;
};

/**
 * `<Alert status="info" title="Heads up">Text</Alert>` in MDX. GitHub-style
 * `> [!NOTE]` blockquotes become this component too (see
 * plugins/remark-github-alerts.ts).
 */
export const MdxAlert = ({
  children,
  colorPalette,
  icon,
  status = 'info',
  title,
}: MdxAlertProps) => (
  <Alert.Root
    borderRadius="lg"
    className="not-prose"
    colorPalette={colorPalette}
    marginY="6"
    status={status}
  >
    {icon ? (
      <Alert.Indicator>
        <span>{icon}</span>
      </Alert.Indicator>
    ) : (
      <Alert.Indicator />
    )}
    <Alert.Content>
      {title ? <Alert.Title fontWeight="semibold">{title}</Alert.Title> : null}
      {children ? (
        <Alert.Description
          css={{
            '& > * + *': { marginTop: '2' },
            '& ul': { listStyleType: 'disc' },
            '& ul, & ol': { paddingInlineStart: '5' },
          }}
        >
          {children}
        </Alert.Description>
      ) : null}
    </Alert.Content>
  </Alert.Root>
);
