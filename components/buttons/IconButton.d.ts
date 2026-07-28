import React from 'react';
export interface IconButtonProps {
  icon: React.ReactNode;
  size?: number;
  variant?: 'ghost' | 'filled' | 'outline';
  onClick?: () => void;
  'aria-label': string;
}
