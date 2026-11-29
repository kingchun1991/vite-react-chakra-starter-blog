import { Avatar, Timeline as ChakraTimeline } from '@chakra-ui/react';
import type { ReactNode } from 'react';
import { LuCheck } from 'react-icons/lu';

export const Timeline = ({ children }: { children: ReactNode }) => (
  <ChakraTimeline.Root className="not-prose" marginY="6" size="xl">
    {children}
  </ChakraTimeline.Root>
);

type TimelineItemProps = {
  /** Image URL shown in the indicator instead of a check mark. */
  avatar?: string;
  children?: ReactNode;
  subtitle?: string;
  title: string;
};

export const TimelineItem = ({
  avatar,
  children,
  subtitle,
  title,
}: TimelineItemProps) => (
  <ChakraTimeline.Item>
    <ChakraTimeline.Connector>
      <ChakraTimeline.Separator />
      <ChakraTimeline.Indicator>
        {avatar ? (
          <Avatar.Root size="full">
            <Avatar.Image alt="" src={avatar} />
            <Avatar.Fallback name={title} />
          </Avatar.Root>
        ) : (
          <LuCheck />
        )}
      </ChakraTimeline.Indicator>
    </ChakraTimeline.Connector>
    <ChakraTimeline.Content gap="1" paddingBottom="6">
      <ChakraTimeline.Title fontWeight="semibold">{title}</ChakraTimeline.Title>
      {subtitle ? (
        <ChakraTimeline.Description>{subtitle}</ChakraTimeline.Description>
      ) : null}
      {children ? (
        <ChakraTimeline.Description color="fg" textStyle="sm">
          {children}
        </ChakraTimeline.Description>
      ) : null}
    </ChakraTimeline.Content>
  </ChakraTimeline.Item>
);
