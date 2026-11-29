import { Box, Clipboard, Flex, IconButton, Text } from '@chakra-ui/react';
import { Highlight, themes } from 'prism-react-renderer';

type CodeBlockProps = {
  code: string;
  language: string;
};

export const CodeBlock = ({ code, language }: CodeBlockProps) => {
  const label = language === 'text' ? 'code' : language;

  return (
    <Box
      borderRadius="lg"
      className="not-prose"
      fontSize="sm"
      marginY="6"
      overflow="hidden"
      position="relative"
    >
      <Flex
        alignItems="center"
        bg="gray.900"
        borderBottomWidth="1px"
        borderColor="whiteAlpha.200"
        justifyContent="space-between"
        paddingX="4"
        paddingY="1"
      >
        <Text color="gray.400" fontFamily="mono" fontSize="xs">
          {label}
        </Text>
        <Clipboard.Root timeout={1500} value={code}>
          <Clipboard.Trigger asChild>
            <IconButton
              _hover={{ bg: 'whiteAlpha.200', color: 'white' }}
              aria-label="Copy code"
              color="gray.400"
              size="xs"
              variant="ghost"
            >
              <Clipboard.Indicator />
            </IconButton>
          </Clipboard.Trigger>
        </Clipboard.Root>
      </Flex>
      <Highlight code={code} language={language} theme={themes.nightOwl}>
        {({ className, style, tokens, getLineProps, getTokenProps }) => (
          <Box
            as="pre"
            className={className}
            fontFamily="mono"
            lineHeight="1.7"
            margin="0"
            overflowX="auto"
            padding="4"
            style={style}
          >
            {tokens.map((line, lineIndex) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: lines have no stable id and never reorder
              <div key={lineIndex} {...getLineProps({ line })}>
                {line.map((token, tokenIndex) => (
                  // biome-ignore lint/suspicious/noArrayIndexKey: tokens have no stable id and never reorder
                  <span key={tokenIndex} {...getTokenProps({ token })} />
                ))}
              </div>
            ))}
          </Box>
        )}
      </Highlight>
    </Box>
  );
};
