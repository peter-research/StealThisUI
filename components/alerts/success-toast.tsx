import React from 'react';
import { CheckCircle, X } from 'lucide-react';

interface SuccessToastProps {
  title: string;
  message: string;
  onDismiss?: () => void;
  className?: string;
}

export function SuccessToast({ title, message, onDismiss, className = '' }: SuccessToastProps) {
  return (
    <div
      role="alert"
      className={`flex w-full max-w-xs items-center gap-3 rounded-lg border border-emerald-200 bg-emerald-50 p-4 shadow-sm dark:border-emerald-800 dark:bg-emerald-950 ${className}`}
    >
      <CheckCircle className="size-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
      <div className="flex-1">
        <p className="text-sm font-medium text-emerald-900 dark:text-emerald-100">{title}</p>
        <p className="mt-0.5 text-sm text-emerald-700 dark:text-emerald-300">{message}</p>
      </div>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          className="rounded p-1 text-emerald-500 hover:bg-emerald-100 dark:text-emerald-400 dark:hover:bg-emerald-900"
          aria-label="Dismiss"
        >
          <X className="size-4" />
        </button>
      )}
    </div>
  );
}
