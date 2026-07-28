import React from 'react';
export interface ButtonProps {
  /** @startingPoint section="Components" subtitle="Primary UI action, sharp corners" viewport="700x220" */
  variant?: 'primary' | 'accent' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  children?: React.ReactNode;
  onClick?: () => void;
  style?: React.CSSProperties;
}
