import React from 'react';
export interface CardProps {
  title?: string;
  meta?: string;
  image?: string;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}
