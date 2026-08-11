import React from 'react';
import { Button } from './Button';

interface ErrorStateProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
}

/**
 * Editorial Error State Component for API failure states
 */
export const ErrorState: React.FC<ErrorStateProps> = ({
  title = "Couldn't load the directory.",
  message = 'Something went wrong while retrieving users from the server.',
  onRetry,
}) => {
  return (
    <div className="bg-red-950/25 border border-red-800/40 rounded-3xl p-8 sm:p-10 text-center max-w-lg mx-auto shadow-2xl space-y-4">
      <div className="w-14 h-14 rounded-2xl bg-red-900/30 border border-red-700/50 flex items-center justify-center text-red-400 font-bold text-2xl mx-auto shadow-inner">
        !
      </div>
      <div>
        <h3 className="text-lg font-bold text-red-200">{title}</h3>
        <p className="text-xs sm:text-sm text-red-300/80 mt-1 leading-relaxed">{message}</p>
      </div>
      {onRetry && (
        <div className="pt-2">
          <Button variant="danger" size="sm" onClick={onRetry}>
            Try again
          </Button>
        </div>
      )}
    </div>
  );
};

export default ErrorState;
