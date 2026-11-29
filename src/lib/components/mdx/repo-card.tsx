import {
  Badge,
  Box,
  Button,
  Card,
  Flex,
  HStack,
  Icon,
  Link,
  Text,
} from '@chakra-ui/react';
import { useCallback, useState } from 'react';
import { LuExternalLink, LuGitFork, LuStar } from 'react-icons/lu';

import { formatDate } from '@/lib/utils/format-date';

type Repo = {
  description?: string;
  forks_count: number;
  html_url: string;
  language?: string;
  name: string;
  owner: { avatar_url?: string; login: string };
  stargazers_count: number;
  topics?: Array<string>;
  updated_at?: string;
};

type RepoCardProps = {
  readme?: string;
  repo: Repo;
};

const MAX_TOPICS = 4;
const README_PREVIEW_LINES = 4;

const LANGUAGE_COLORS: Record<string, string> = {
  Go: '#00ADD8',
  JavaScript: '#f1e05a',
  Python: '#3572A5',
  Rust: '#dea584',
  TypeScript: '#3178c6',
};

const RepoStats = ({ repo }: { repo: Repo }) => (
  <HStack color="fg.muted" fontSize="sm" gap="4" wrap="wrap">
    {repo.language ? (
      <HStack gap="1.5">
        <Box
          bg={LANGUAGE_COLORS[repo.language] ?? 'gray.500'}
          borderRadius="full"
          boxSize="2.5"
        />
        <Text>{repo.language}</Text>
      </HStack>
    ) : null}
    <HStack gap="1">
      <Icon>
        <LuStar />
      </Icon>
      <Text>{repo.stargazers_count.toLocaleString('en')}</Text>
    </HStack>
    <HStack gap="1">
      <Icon>
        <LuGitFork />
      </Icon>
      <Text>{repo.forks_count.toLocaleString('en')}</Text>
    </HStack>
    {repo.updated_at ? (
      <Text>Updated {formatDate(repo.updated_at)}</Text>
    ) : null}
  </HStack>
);

const ReadmePreview = ({ readme }: { readme: string }) => {
  const [expanded, setExpanded] = useState(false);
  const toggle = useCallback(() => setExpanded((value) => !value), []);

  return (
    <Box bg="bg.subtle" borderRadius="md" fontSize="sm" padding="3">
      <Text
        color="fg.muted"
        fontFamily="mono"
        lineClamp={expanded ? undefined : README_PREVIEW_LINES}
        whiteSpace="pre-wrap"
      >
        {readme}
      </Text>
      <Button marginTop="2" onClick={toggle} size="xs" variant="ghost">
        {expanded ? 'Show less' : 'Show README'}
      </Button>
    </Box>
  );
};

/** GitHub repository card: `<RepoCard repo={{...}} readme="..." />`. */
export const RepoCard = ({ readme, repo }: RepoCardProps) => {
  const topics = repo.topics ?? [];

  return (
    <Card.Root className="not-prose" marginY="6" size="sm">
      <Card.Body gap="3">
        <Flex alignItems="flex-start" gap="2" justifyContent="space-between">
          <Box minWidth="0">
            <Link
              fontSize="lg"
              fontWeight="semibold"
              href={repo.html_url}
              rel="noopener noreferrer"
              target="_blank"
            >
              <Text as="span" color="fg.muted">
                {repo.owner.login}/
              </Text>
              {repo.name}
            </Link>
            {repo.description ? (
              <Text color="fg.muted" fontSize="sm" lineClamp={2}>
                {repo.description}
              </Text>
            ) : null}
          </Box>
          <Badge variant="outline">Public</Badge>
        </Flex>
        <RepoStats repo={repo} />
        {topics.length > 0 ? (
          <HStack gap="1.5" wrap="wrap">
            {topics.slice(0, MAX_TOPICS).map((topic) => (
              <Badge colorPalette="teal" key={topic} variant="subtle">
                {topic}
              </Badge>
            ))}
          </HStack>
        ) : null}
        {readme ? <ReadmePreview readme={readme} /> : null}
      </Card.Body>
      <Card.Footer>
        <Button asChild size="sm" variant="outline">
          <a href={repo.html_url} rel="noopener noreferrer" target="_blank">
            View on GitHub <LuExternalLink />
          </a>
        </Button>
      </Card.Footer>
    </Card.Root>
  );
};
