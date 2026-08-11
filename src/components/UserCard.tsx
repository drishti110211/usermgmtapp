import React from 'react';
import type { User } from '../types/user';
import { Button } from './Button';

interface UserCardProps {
  user: User;
  onView: (id: number) => void;
  onEdit: (id: number) => void;
  onDelete: (id: number) => void;
}

/**
 * Responsive Card Component for User entries (Optimized for small screens & mobile 320px+)
 */
export const UserCard: React.FC<UserCardProps> = ({ user, onView, onEdit, onDelete }) => {
  return (
    <div className="bg-slate-900 border border-slate-800/90 hover:border-indigo-500/40 rounded-2xl p-5 transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-indigo-500/5 flex flex-col justify-between group">
      <div>
        {/* Card Header: Avatar & User Info */}
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-base shadow-md shadow-indigo-600/20 shrink-0">
              {user.name.charAt(0)}
            </div>
            <div className="min-w-0">
              <h3 className="font-bold text-base text-white group-hover:text-indigo-400 transition-colors truncate">
                {user.name}
              </h3>
              <p className="text-xs text-slate-400 truncate">@{user.username}</p>
            </div>
          </div>
          <span className="text-xs font-mono text-slate-400 bg-slate-950 border border-slate-800 px-2 py-0.5 rounded-md shrink-0">
            #{user.id}
          </span>
        </div>

        {/* User Details */}
        <div className="space-y-2 text-xs text-slate-300 mb-5 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800/80">
          <div className="flex items-center justify-between gap-2">
            <span className="text-slate-500 shrink-0">Email:</span>
            <span className="font-medium text-slate-200 truncate">{user.email}</span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-slate-500 shrink-0">Phone:</span>
            <span className="font-medium text-slate-200 truncate">{user.phone}</span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-slate-500 shrink-0">Company:</span>
            <span className="font-medium text-indigo-400 truncate">
              {user.company?.name || 'N/A'}
            </span>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-800/80">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onView(user.id)}
          aria-label={`View user details for ${user.name}`}
        >
          View
        </Button>
        <Button
          variant="secondary"
          size="sm"
          onClick={() => onEdit(user.id)}
          aria-label={`Edit user details for ${user.name}`}
        >
          Edit
        </Button>
        <Button
          variant="danger"
          size="sm"
          onClick={() => onDelete(user.id)}
          aria-label={`Delete user ${user.name}`}
        >
          Delete
        </Button>
      </div>
    </div>
  );
};

export default UserCard;
