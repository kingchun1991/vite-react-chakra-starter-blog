import { slug } from 'github-slugger';

/** URL-safe slug for a tag or category, e.g. `Chakra UI` → `chakra-ui`. */
export const slugify = (value: string) => slug(value);
