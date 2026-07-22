/**
 * Site nav header. brand='collective' (privatepracticecollective.co) or 'crm' (privatepracticecrm.app) — company pages never get the product lockup and vice versa.
 */
export interface NavHeaderProps {
  /** @default 'collective' */
  brand?: 'collective' | 'crm';
  links?: string[];
  /** @default 'Book a free call' */
  cta?: string;
  onCta?: () => void;
}
