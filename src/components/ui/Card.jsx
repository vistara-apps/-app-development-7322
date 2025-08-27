import React from 'react';
import { clsx } from 'clsx';

const cardVariants = {
  default: 'bg-surface border border-gray-200',
  event: 'bg-surface border border-gray-200 hover:shadow-lg transition-shadow',
};

export function Card({ variant = 'default', className, children, ...props }) {
  return (
    <div
      className={clsx(
        'rounded-lg shadow-card p-6',
        cardVariants[variant],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}