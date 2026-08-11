import React from 'react';
import type { User } from '../types/user';

interface UserStatsProps {
  totalUsers: number;
  filteredCount: number;
  latestUser?: User | null;
}

/**
 * High-density Insight Strip Component
 * Integrates key metrics into a subtle, non-intrusive metadata strip.
 */
export const UserStats: React.FC<UserStatsProps> = ({
  totalUsers,
  filteredCount,
  latestUser,
}) => {
  return (
    <div className="bg-[#12151e]/80 border border-white/[0.07] rounded-2xl p-4 shadow-sm backdrop-blur-md">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 divide-y sm:divide-y-0 sm:divide-x divide-white/[0.06]">
        {/* Metric 1: Total Users */}
        <div className="pt-2 sm:pt-0 sm:px-4 first:px-0">
          <span className="text-[10px] font-semibold tracking-[0.15em] text-slate-500 uppercase block font-mono">
            TOTAL MEMBERS
          </span>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-xl sm:text-2xl font-black text-white font-mono tracking-tight">
              {totalUsers}
            </span>
            <span className="text-[10px] font-mono text-emerald-400">ACTIVE</span>
          </div>
        </div>

        {/* Metric 2: Directory Health */}
        <div className="pt-2 sm:pt-0 sm:px-4">
          <span className="text-[10px] font-semibold tracking-[0.15em] text-slate-500 uppercase block font-mono">
            DIRECTORY HEALTH
          </span>
          <div className="flex items-center gap-2 mt-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-semibold text-slate-200">100% Synced</span>
          </div>
        </div>

        {/* Metric 3: Latest Addition */}
        <div className="pt-2 sm:pt-0 sm:px-4">
          <span className="text-[10px] font-semibold tracking-[0.15em] text-slate-500 uppercase block font-mono">
            LATEST ADDITION
          </span>
          <div className="mt-1 truncate">
            <span className="text-xs font-bold text-blue-400 truncate block">
              {latestUser ? latestUser.name : 'N/A'}
            </span>
            {latestUser && (
              <span className="text-[10px] text-slate-500 font-mono">@{latestUser.username}</span>
            )}
          </div>
        </div>

        {/* Metric 4: Search Match Count */}
        <div className="pt-2 sm:pt-0 sm:px-4">
          <span className="text-[10px] font-semibold tracking-[0.15em] text-slate-500 uppercase block font-mono">
            MATCH RESULTS
          </span>
          <div className="flex items-baseline gap-1.5 mt-1">
            <span className="text-xl sm:text-2xl font-black text-white font-mono">
              {filteredCount}
            </span>
            <span className="text-[11px] text-slate-400">
              {filteredCount === 1 ? 'user' : 'users'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserStats;
