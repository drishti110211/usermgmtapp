import React from 'react';

export interface LoadingSpinnerProps {
  message?: string;
  size?: 'sm' | 'md' | 'lg';
  fullPage?: boolean;
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  message = 'Loading data...',
  size = 'md',
  fullPage = false,
}) => {
  const sizeMap = {
    sm: 'w-6 h-6 border-2',
    md: 'w-10 h-10 border-3',
    lg: 'w-16 h-16 border-4',
  };

  const content = (
    <div className="flex flex-col items-center justify-center p-8 text-center">
      <div className="relative">
        <div
          className={`${sizeMap[size]} rounded-full border-slate-800 border-t-indigo-500 animate-spin shadow-lg`}
        />
        <div className="absolute inset-0 rounded-full border-indigo-500/20 blur-sm" />
      </div>
      {message && (
        <p className="mt-4 text-sm font-medium text-slate-400 animate-pulse tracking-wide">
          {message}
        </p>
      )}
    </div>
  );

  if (fullPage) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        {content}
      </div>
    );
  }

  return content;
};

export default LoadingSpinner;
