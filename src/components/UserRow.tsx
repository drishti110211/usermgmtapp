import React from 'react';
import type { User } from '../types/user';
import { UserAvatar } from './UserAvatar';
import { UserActions } from './UserActions';

interface UserRowProps {
  user: User;
  onView: (id: number) => void;
  onEdit: (id: number) => void;
  onDelete: (id: number) => void;
}

/**
 * Editorial Directory Row Component
 * Seamless, rich directory item with distinct typography hierarchy and metadata representation.
 */
export const UserRow: React.FC<UserRowProps> = ({ user, onView, onEdit, onDelete }) => {
  return (
    <div
      onClick={() => onView(user.id)}
      className="bg-[#12151e]/80 hover:bg-[#181c28] border border-white/[0.06] hover:border-blue-500/30 rounded-2xl p-4 sm:p-4.5 transition-all duration-150 shadow-sm group cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-4"
    >
      {/* Column 1: Member Avatar + Name + Username */}
      <div className="flex items-center gap-3.5 min-w-0 md:w-1/3">
        <UserAvatar name={user.name} size="md" className="group-hover:scale-105" />

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h3 className="font-bold text-sm sm:text-base text-white group-hover:text-blue-400 transition-colors truncate">
              {user.name}
            </h3>
            <span className="text-[10px] font-mono text-slate-500 bg-white/[0.04] border border-white/[0.06] px-1.5 py-0.5 rounded shrink-0">
              #{user.id}
            </span>
          </div>

          <p className="text-xs text-slate-400 font-mono mt-0.5 truncate">
            @{user.username}
          </p>
        </div>
      </div>

      {/* Column 2: Contact Metadata (Email & Phone) */}
      <div className="flex flex-col gap-1 text-xs text-slate-400 md:w-1/3">
        <div className="flex items-center gap-1.5 truncate" title={user.email}>
          <span className="text-slate-500 text-[11px]">✉</span>
          <span className="truncate text-slate-300">{user.email}</span>
        </div>
        <div className="flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
          <span className="text-slate-500">☎</span>
          <span>{user.phone}</span>
        </div>
      </div>

      {/* Column 3: Location & Company Badge */}
      <div className="flex items-center gap-2 md:w-1/4">
        {user.address?.city && (
          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-300 bg-white/[0.04] border border-white/[0.06] px-2.5 py-1 rounded-lg shrink-0">
            <span className="text-amber-400 text-xs">📍</span>
            <span className="truncate">{user.address.city}</span>
          </span>
        )}
      </div>

      {/* Column 4: Primary & Contextual Actions */}
      <div
        className="flex items-center justify-between sm:justify-end gap-3 border-t md:border-t-0 border-white/[0.06] pt-3 md:pt-0 shrink-0"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => onView(user.id)}
          className="text-xs font-semibold text-blue-400 hover:text-blue-300 flex items-center gap-1 group-hover:translate-x-0.5 transition-transform"
        >
          <span>View profile</span>
          <span>→</span>
        </button>

        <UserActions
          userId={user.id}
          userName={user.name}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      </div>
    </div>
  );
};

export default UserRow;
