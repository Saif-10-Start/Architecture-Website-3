import React from 'react';
export interface ToastProps {
  message: string;
  variant?: 'default' | 'accent';
  onClose?: () => void;
}
