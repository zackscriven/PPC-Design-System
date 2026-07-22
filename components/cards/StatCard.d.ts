/**
 * Stat/metric card. Set placeholder when the figure is illustrative — the brand bans invented "real-sounding" numbers.
 */
export interface StatCardProps {
  /** The big Playfair figure, e.g. "XX%" */
  value: React.ReactNode;
  label: string;
  note?: string;
  /** Renders a "Placeholder — not a real figure" caption @default false */
  placeholder?: boolean;
}
