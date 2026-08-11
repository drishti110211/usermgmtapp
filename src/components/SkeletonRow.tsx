import React from 'react';

interface SkeletonRowProps {
  count?: number;
  viewMode?: 'list' | 'grid';
}

/**
 * Skeleton Loader Component
 * Replaces plain spinning indicators with realistic content skeletons during loading states.
 */
export const SkeletonRow: React.FC<SkeletonRowProps> = ({ count = 5, viewMode = 'list' }) => {
  const items = Array.from({ length: count });

  if (viewMode === 'grid') {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 animate-pulse">
        {items.map((_, i) => (
          <div key={i} className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 bg-slate-800 rounded-xl" />
              <div className="space-y-2 flex-1">
                <div className="h-4 bg-slate-800 rounded w-2/3" />
                <div className="h-3 bg-slate-800/60 rounded w-1/3" />
              </div>
            </div>
            <div className="space-y-2 py-2">
              <div className="h-3 bg-slate-800/50 rounded w-full" />
              <div className="h-3 bg-slate-800/50 rounded w-4/5" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-3 animate-pulse">
      {items.map((_, i) => (
        <div
          key={i}
          className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-slate-800 rounded-2xl" />
            <div className="space-y-2">
              <div className="h-4 bg-slate-800 rounded w-36" />
              <div className="h-3 bg-slate-800/60 rounded w-24" />
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="h-3 bg-slate-800/50 rounded w-32 hidden sm:block" />
            <div className="h-3 bg-slate-800/50 rounded w-24 hidden md:block" />
            <div className="w-8 h-8 bg-slate-800/60 rounded-xl" />
          </div>
        </div>
      ))}
    </div>
  );
};

export default SkeletonRow;
