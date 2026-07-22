/**
 * Inline-SVG logo lockup — renders in true Playfair/Nunito (the standalone .svg assets fall back to Georgia inside <img>). Same geometry as the approved asset files.
 */
export interface LogoProps {
  /** @default 'collective' */
  brand?: 'collective' | 'crm' | 'practiceos';
  /** Wordmark color for light or dark surfaces @default 'light' */
  tone?: 'light' | 'dark';
  /** Full horizontal lockup, mark-only, or stacked @default 'full' */
  kind?: 'full' | 'mark' | 'stacked';
  /** Rendered height in px @default 44 */
  height?: number;
}
