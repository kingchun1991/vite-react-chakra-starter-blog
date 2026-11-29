import { Box, Container, Flex } from '@chakra-ui/react';
import type { ReactNode } from 'react';

import { Footer } from './components/footer';
import { Header } from './components/header';

type LayoutProps = {
  children: ReactNode;
};

export const Layout = ({ children }: LayoutProps) => (
  <Flex direction="column" minHeight="100dvh">
    <Header />
    <Box as="main" flex="1" paddingY={{ base: '8', md: '12' }}>
      <Container maxWidth="5xl">{children}</Container>
    </Box>
    <Footer />
  </Flex>
);
