/**
 * Kicker pill / badge. Pass a content pillar to get its live accent color, or children for a custom label.
 */
export interface BadgeProps {
  /** Content pillar — sets label + accent from the live pillar system */
  pillar?: 'case-studies' | 'news' | 'education' | 'offer' | 'workshops';
  /** @default 'outline' */
  tone?: 'outline' | 'solid';
  children?: React.ReactNode;
}
