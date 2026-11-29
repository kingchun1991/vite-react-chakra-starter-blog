import { Clipboard, HStack, IconButton, Text } from '@chakra-ui/react';
import { FaFacebook, FaLinkedin, FaXTwitter } from 'react-icons/fa6';

import { absoluteUrl } from '@/lib/utils/seo';

type ShareButtonsProps = {
  path: string;
  title: string;
};

export const ShareButtons = ({ path, title }: ShareButtonsProps) => {
  const url = encodeURIComponent(absoluteUrl(path));
  const text = encodeURIComponent(title);
  const links = [
    {
      href: `https://x.com/intent/post?url=${url}&text=${text}`,
      icon: <FaXTwitter />,
      label: 'Share on X',
    },
    {
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
      icon: <FaLinkedin />,
      label: 'Share on LinkedIn',
    },
    {
      href: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
      icon: <FaFacebook />,
      label: 'Share on Facebook',
    },
  ];

  return (
    <HStack gap="1">
      <Text color="fg.muted" fontSize="sm" marginInlineEnd="2">
        Share
      </Text>
      {links.map(({ href, icon, label }) => (
        <IconButton
          aria-label={label}
          asChild
          key={label}
          size="sm"
          variant="ghost"
        >
          <a href={href} rel="noopener noreferrer" target="_blank">
            {icon}
          </a>
        </IconButton>
      ))}
      <Clipboard.Root timeout={1500} value={absoluteUrl(path)}>
        <Clipboard.Trigger asChild>
          <IconButton aria-label="Copy link" size="sm" variant="ghost">
            <Clipboard.Indicator />
          </IconButton>
        </Clipboard.Trigger>
      </Clipboard.Root>
    </HStack>
  );
};
