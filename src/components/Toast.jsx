import React from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export default function Toast({ toasts, onDismiss }) {
  if (!toasts || toasts.length === 0) return null;

  return (
    <div className="toast-container" role="region" aria-live="polite">
      {toasts.map((toast) => {
        const Icon = toast.type === 'error' ? AlertCircle : (toast.type === 'info' ? Info : CheckCircle2);
        const iconColor = toast.type === 'error' ? '#f43f5e' : (toast.type === 'info' ? '#38bdf8' : '#10b981');

        return (
          <div key={toast.id} className="toast-message">
            <Icon size={20} color={iconColor} />
            <span style={{ flex: 1 }}>{toast.text}</span>
            <button
              onClick={() => onDismiss(toast.id)}
              style={{ color: '#94a3b8', display: 'flex', alignItems: 'center' }}
              aria-label="Close notification"
            >
              <X size={16} />
            </button>
          </div>
        );
      })}
    </div>
  );
}
