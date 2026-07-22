/**
 * Offer/pricing card — layout only. Always renders a "Placeholder figure" caption; never pass real pricing.
 */
export interface PricingCardProps {
  name: string;
  /** Clearly-marked placeholder, e.g. "$XX" */
  price: string;
  /** @default '/mo' */
  period?: string;
  blurb?: string;
  features?: string[];
  /** @default 'Get started' */
  cta?: string;
  /** Plum border + primary CTA @default false */
  featured?: boolean;
  /** Adds the Founding Member ribbon @default false */
  founding?: boolean;
  onCta?: () => void;
}
