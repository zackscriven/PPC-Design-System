/**
 * Brand button. Primary = plum fill, secondary = plum outline, ghost = underlined text.
 */
export interface ButtonProps {
  /** Visual style @default 'primary' */
  variant?: 'primary' | 'secondary' | 'ghost';
  /** @default 'md' */
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  children?: React.ReactNode;
  onClick?: () => void;
}
