import React from 'react';

export type FilterTab = 'all' | 'alphabetical' | 'recent';
export type ViewMode = 'list' | 'grid';

interface DirectoryToolbarProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  activeFilter: FilterTab;
  onFilterChange: (filter: FilterTab) => void;
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
  onRefresh: () => void;
  isLoading: boolean;
}

/**
 * Modern Directory Toolbar Component
 * Clean input search with clear trigger, segment controls, view switcher, and refresh.
 */
export const DirectoryToolbar: React.FC<DirectoryToolbarProps> = ({
  searchTerm,
  onSearchChange,
  activeFilter,
  onFilterChange,
  viewMode,
  onViewModeChange,
  onRefresh,
  isLoading,
}) => {
  return (
    <div className="bg-[#12151e] border border-white/[0.07] rounded-2xl p-3 sm:p-4 shadow-sm flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
      {/* Search Bar */}
      <div className="relative flex-1">
        <svg
          className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
          />
        </svg>
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search people, email, username, phone..."
          className="w-full bg-[#0b0d11] border border-white/[0.08] focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 rounded-xl pl-10 pr-9 py-2 text-xs sm:text-sm text-slate-200 placeholder-slate-500 transition-all outline-none"
        />
        {searchTerm ? (
          <button
            type="button"
            onClick={() => onSearchChange('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white text-xs font-bold"
            title="Clear search"
          >
            ✕
          </button>
        ) : (
          <span className="hidden sm:block absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-mono text-slate-600 bg-white/[0.04] border border-white/[0.06] px-1.5 py-0.5 rounded">
            /
          </span>
        )}
      </div>

      {/* Right Controls */}
      <div className="flex flex-wrap items-center justify-between sm:justify-end gap-3">
        {/* Filter Segment Tabs */}
        <div className="bg-[#0b0d11] border border-white/[0.08] p-1 rounded-xl flex items-center gap-1 text-xs">
          <button
            type="button"
            onClick={() => onFilterChange('all')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${
              activeFilter === 'all'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            All People
          </button>
          <button
            type="button"
            onClick={() => onFilterChange('alphabetical')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${
              activeFilter === 'alphabetical'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            A–Z
          </button>
          <button
            type="button"
            onClick={() => onFilterChange('recent')}
            className={`px-3 py-1.5 rounded-lg font-medium transition-colors ${
              activeFilter === 'recent'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Recent
          </button>
        </div>

        {/* View Switcher */}
        <div className="bg-[#0b0d11] border border-white/[0.08] p-1 rounded-xl flex items-center gap-1 text-xs">
          <button
            type="button"
            onClick={() => onViewModeChange('list')}
            className={`p-1.5 rounded-lg transition-colors ${
              viewMode === 'list' ? 'bg-white/[0.08] text-blue-400' : 'text-slate-500 hover:text-slate-300'
            }`}
            title="List View"
            aria-label="List View"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => onViewModeChange('grid')}
            className={`p-1.5 rounded-lg transition-colors ${
              viewMode === 'grid' ? 'bg-white/[0.08] text-blue-400' : 'text-slate-500 hover:text-slate-300'
            }`}
            title="Grid View"
            aria-label="Grid View"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
            </svg>
          </button>
        </div>

        {/* Refresh */}
        <button
          type="button"
          onClick={onRefresh}
          disabled={isLoading}
          className="p-2 rounded-xl bg-[#0b0d11] border border-white/[0.08] text-slate-400 hover:text-white hover:border-slate-700 transition-all text-xs"
          title="Reload Directory"
          aria-label="Reload Directory"
        >
          <svg className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default DirectoryToolbar;
