import React from 'react';
import { Button } from './Button';

interface EmptyStateProps {
  searchTerm?: string;
  onResetSearch?: () => void;
  onReload?: () => void;
}

/**
 * Editorial Empty State Component for zero search results or zero users
 */
export const EmptyState: React.FC<EmptyStateProps> = ({
  searchTerm,
  onResetSearch,
  onReload,
}) => {
  return (
    <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-10 sm:p-14 text-center max-w-lg mx-auto shadow-2xl space-y-5">
      <div className="w-16 h-16 rounded-2xl bg-slate-950 border border-slate-800/80 flex items-center justify-center text-slate-500 mx-auto shadow-inner">
        <svg className="w-8 h-8 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
        </svg>
      </div>

      <div>
        <h3 className="text-xl font-bold text-white tracking-tight">
          {searchTerm ? 'No people found' : 'Directory is Empty'}
        </h3>
        <p className="text-slate-400 text-sm mt-1.5 leading-relaxed">
          {searchTerm ? (
            <>
              Try a different name, email, or username query for{' '}
              <span className="font-mono text-indigo-400">"{searchTerm}"</span>.
            </>
          ) : (
            'No user records exist in the directory.'
          )}
        </p>
      </div>

      <div className="pt-2">
        {searchTerm && onResetSearch ? (
          <Button variant="outline" size="sm" onClick={onResetSearch}>
            Reset Search Filter
          </Button>
        ) : (
          onReload && (
            <Button variant="primary" size="sm" onClick={onReload}>
              Reload Directory
            </Button>
          )
        )}
      </div>
    </div>
  );
};

export default EmptyState;
