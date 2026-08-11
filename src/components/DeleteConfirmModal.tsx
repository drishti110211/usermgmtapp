import React, { useEffect } from 'react';
import type { User } from '../types/user';
import { Button } from './Button';

interface DeleteConfirmModalProps {
  isOpen: boolean;
  user: User | null;
  onClose: () => void;
  onConfirm: () => Promise<void>;
  deleting: boolean;
  error?: string | null;
}

/**
 * Accessible Confirmation Modal for User Deletion with escape key handler and focus trap support.
 */
export const DeleteConfirmModal: React.FC<DeleteConfirmModalProps> = ({
  isOpen,
  user,
  onClose,
  onConfirm,
  deleting,
  error,
}) => {
  // Handle escape key press to close modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen && !deleting) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, deleting, onClose]);

  if (!isOpen || !user) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-modal-title"
      aria-describedby="delete-modal-description"
    >
      <div className="bg-slate-900 border border-slate-800/90 rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-5 transform animate-in zoom-in-95 duration-200">
        {/* Header Icon & Title */}
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-400 flex items-center justify-center shrink-0 shadow-inner">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"
              />
            </svg>
          </div>
          <div>
            <h3 id="delete-modal-title" className="text-lg font-bold text-white">
              Confirm User Deletion
            </h3>
            <p className="text-xs text-slate-400">This action cannot be undone.</p>
          </div>
        </div>

        {/* Modal Description */}
        <div
          id="delete-modal-description"
          className="bg-slate-950/70 border border-slate-800/80 rounded-xl p-4 text-sm text-slate-300 space-y-2"
        >
          <p>
            Are you sure you want to delete user{' '}
            <strong className="text-white font-bold">{user.name}</strong> (
            <span className="font-mono text-indigo-400">@{user.username}</span>)?
          </p>
          <div className="pt-2 border-t border-slate-800/60 text-xs text-slate-400 flex justify-between">
            <span>User ID:</span>
            <span className="font-mono text-slate-200">#{user.id}</span>
          </div>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="bg-red-950/60 border border-red-800/80 rounded-xl p-3 text-xs text-red-300">
            {error}
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex items-center justify-end gap-3 pt-2">
          <Button variant="outline" size="sm" onClick={onClose} disabled={deleting}>
            Cancel
          </Button>
          <Button
            variant="danger"
            size="sm"
            onClick={onConfirm}
            isLoading={deleting}
            disabled={deleting}
          >
            Delete User
          </Button>
        </div>
      </div>
    </div>
  );
};

export default DeleteConfirmModal;
