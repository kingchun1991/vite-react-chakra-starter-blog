import { Button, Card, Image } from '@chakra-ui/react';

type ProductCardProps = {
  imgsrc: string;
  price: string;
  title: string;
  url: string;
};

/** Affiliate-style product card: `<ProductCard title price imgsrc url />`. */
export const ProductCard = ({
  imgsrc,
  price,
  title,
  url,
}: ProductCardProps) => (
  <Card.Root
    className="not-prose"
    marginX="auto"
    marginY="6"
    maxWidth="xs"
    overflow="hidden"
  >
    <Image
      alt={title}
      aspectRatio="4/3"
      bg="white"
      loading="lazy"
      objectFit="contain"
      padding="4"
      src={imgsrc}
    />
    <Card.Body gap="2">
      <Card.Title>{title}</Card.Title>
      <Card.Description fontSize="xl" fontWeight="bold">
        {price}
      </Card.Description>
    </Card.Body>
    <Card.Footer>
      <Button asChild colorPalette="teal" width="full">
        <a href={url} rel="noopener noreferrer sponsored" target="_blank">
          View product
        </a>
      </Button>
    </Card.Footer>
  </Card.Root>
);
