import { Box, Skeleton } from '@chakra-ui/react';
import { useEffect, useId, useRef, useState } from 'react';

import { useColorMode } from '@/lib/components/ui/color-mode';

const NON_ID_CHARACTERS_REGEX = /[^a-zA-Z0-9-]/gu;

/**
 * Renders a ```mermaid code block as a diagram. Mermaid is large, so it is
 * imported only when a page contains a diagram, and only in the browser.
 */
export const Mermaid = ({ code }: { code: string }) => {
  const { colorMode } = useColorMode();
  const containerRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<'error' | 'loading' | 'ready'>(
    'loading'
  );
  const diagramId = `mermaid-${useId().replace(NON_ID_CHARACTERS_REGEX, '')}`;

  useEffect(() => {
    let cancelled = false;

    const render = async () => {
      try {
        const { default: mermaid } = await import('mermaid');
        mermaid.initialize({
          securityLevel: 'strict',
          startOnLoad: false,
          theme: colorMode === 'dark' ? 'dark' : 'default',
        });
        const { svg } = await mermaid.render(diagramId, code);
        if (!cancelled && containerRef.current) {
          // Mermaid sanitizes the SVG with securityLevel: 'strict'.
          containerRef.current.innerHTML = svg;
          setStatus('ready');
        }
      } catch {
        if (!cancelled) {
          setStatus('error');
        }
      }
    };

    render();
    return () => {
      cancelled = true;
    };
  }, [code, colorMode, diagramId]);

  return (
    <Box className="not-prose" marginY="6" overflowX="auto">
      {status === 'loading' ? <Skeleton borderRadius="lg" height="48" /> : null}
      {status === 'error' ? (
        <Box as="pre" bg="bg.muted" borderRadius="lg" fontSize="sm" padding="4">
          {code}
        </Box>
      ) : null}
      <Box
        aria-label="Diagram"
        display={status === 'ready' ? 'flex' : 'none'}
        justifyContent="center"
        ref={containerRef}
        role="img"
      />
    </Box>
  );
};
