/**
 * Testimonial / pull-quote block. Playfair italic on soft blush (light) or deep plum (dark).
 */
export interface QuoteBlockProps {
  quote: string;
  name?: string;
  role?: string;
  /** @default 'light' */
  tone?: 'light' | 'dark';
}
