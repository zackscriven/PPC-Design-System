/**
 * Feature card: white panel, hairline border, Playfair title + Nunito body. accent adds a thin peach top border.
 */
export interface FeatureCardProps {
  title: React.ReactNode;
  /** Small tracked eyebrow above the title */
  kicker?: string;
  /** Thin peach top border @default false */
  accent?: boolean;
  children?: React.ReactNode;
}
