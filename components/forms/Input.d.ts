/**
 * Form input for funnel/application pages. as='textarea'|'select' switches the control; ConsentCheckbox (same file) renders A2P consent rows.
 */
export interface InputProps {
  label?: string;
  hint?: string;
  /** @default 'text' */
  type?: string;
  /** @default 'input' */
  as?: 'input' | 'textarea' | 'select';
  options?: string[];
  placeholder?: string;
  /** Appends "(optional)" to the label @default false */
  optional?: boolean;
}
