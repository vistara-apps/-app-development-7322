import React from 'react';
import { clsx } from 'clsx';

export function Input({ 
  label, 
  error, 
  className, 
  icon: Icon,
  ...props 
}) {
  return (
    <div className="space-y-2">
      {label && (
        <label className="block caption text-text-primary font-medium">
          {label}
        </label>
      )}
      <div className="relative">
        {Icon && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Icon className="h-5 w-5 text-text-secondary" />
          </div>
        )}
        <input
          className={clsx(
            'block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary',
            Icon && 'pl-10',
            error && 'border-red-500 focus:ring-red-500 focus:border-red-500',
            className
          )}
          {...props}
        />
      </div>
      {error && (
        <p className="caption text-red-600">{error}</p>
      )}
    </div>
  );
}