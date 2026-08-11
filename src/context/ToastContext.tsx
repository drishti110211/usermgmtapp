import React, { useState, useCallback } from 'react';
import type { Toast, ToastType } from '../types/toast';
import { ToastContext } from './ToastContextInstance';

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);

  const addToast = useCallback(
    (message: string, type: ToastType = 'info', title?: string, duration: number = 4000) => {
      const id = Math.random().toString(36).substring(2, 9);
      const newToast: Toast = { id, message, type, title, duration };

      setToasts((prev) => [...prev, newToast]);

      if (duration > 0) {
        setTimeout(() => {
          removeToast(id);
        }, duration);
      }
    },
    [removeToast]
  );

  const showSuccess = useCallback(
    (message: string, title?: string) => addToast(message, 'success', title),
    [addToast]
  );

  const showError = useCallback(
    (message: string, title?: string) => addToast(message, 'error', title),
    [addToast]
  );

  const showInfo = useCallback(
    (message: string, title?: string) => addToast(message, 'info', title),
    [addToast]
  );

  return (
    <ToastContext.Provider
      value={{ toasts, addToast, removeToast, showSuccess, showError, showInfo }}
    >
      {children}
      {/* Non-blocking Toast Container */}
      <div
        aria-live="assertive"
        className="fixed bottom-5 right-5 z-50 flex flex-col gap-3 max-w-sm w-full pointer-events-none px-4 sm:px-0"
      >
        {toasts.map((toast) => (
          <ToastItem key={toast.id} toast={toast} onClose={() => removeToast(toast.id)} />
        ))}
      </div>
    </ToastContext.Provider>
  );
};

// Sub-component for individual toast item
const ToastItem: React.FC<{ toast: Toast; onClose: () => void }> = ({ toast, onClose }) => {
  const typeStyles = {
    success: 'bg-slate-900 border-emerald-500/50 text-emerald-200 shadow-emerald-500/10',
    error: 'bg-slate-900 border-red-500/50 text-red-200 shadow-red-500/10',
    info: 'bg-slate-900 border-indigo-500/50 text-indigo-200 shadow-indigo-500/10',
    warning: 'bg-slate-900 border-amber-500/50 text-amber-200 shadow-amber-500/10',
  };

  const iconMap = {
    success: (
      <div className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 font-bold">
        ✓
      </div>
    ),
    error: (
      <div className="w-7 h-7 rounded-lg bg-red-500/20 text-red-400 flex items-center justify-center shrink-0 font-bold">
        !
      </div>
    ),
    info: (
      <div className="w-7 h-7 rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center shrink-0 font-bold">
        i
      </div>
    ),
    warning: (
      <div className="w-7 h-7 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0 font-bold">
        ⚠
      </div>
    ),
  };

  return (
    <div
      className={`pointer-events-auto border rounded-2xl p-4 shadow-2xl backdrop-blur-md flex items-start justify-between gap-3 animate-in slide-in-from-bottom-5 duration-300 ${
        typeStyles[toast.type]
      }`}
      role="alert"
    >
      <div className="flex items-start gap-3 min-w-0">
        {iconMap[toast.type]}
        <div className="min-w-0">
          {toast.title && <h4 className="font-bold text-sm text-white">{toast.title}</h4>}
          <p className="text-xs leading-relaxed opacity-90 break-words">{toast.message}</p>
        </div>
      </div>
      <button
        onClick={onClose}
        className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-colors"
        aria-label="Close notification"
      >
        ✕
      </button>
    </div>
  );
};

export default ToastProvider;
