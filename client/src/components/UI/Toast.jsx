/**
 * Toast Component
 * Toast notifications with auto-dismiss
 */

import { useEffect } from 'react';
import { FiX, FiCheckCircle, FiAlertCircle, FiInfo } from 'react-icons/fi';

const Toast = ({
  id,
  message,
  type = 'info',
  duration = 3000,
  onClose,
}) => {
  useEffect(() => {
    if (duration > 0) {
      const timer = setTimeout(onClose, duration);
      return () => clearTimeout(timer);
    }
  }, [duration, onClose]);

  const typeConfig = {
    success: {
      bg: 'bg-success-50 border-success-200',
      text: 'text-success-900',
      icon: FiCheckCircle,
      iconColor: 'text-success-600',
    },
    error: {
      bg: 'bg-danger-50 border-danger-200',
      text: 'text-danger-900',
      icon: FiAlertCircle,
      iconColor: 'text-danger-600',
    },
    warning: {
      bg: 'bg-warning-50 border-warning-200',
      text: 'text-warning-900',
      icon: FiAlertCircle,
      iconColor: 'text-warning-600',
    },
    info: {
      bg: 'bg-primary-50 border-primary-200',
      text: 'text-primary-900',
      icon: FiInfo,
      iconColor: 'text-primary-600',
    },
  };

  const config = typeConfig[type];
  const Icon = config.icon;

  return (
    <div
      className={`flex items-start gap-3 ${config.bg} ${config.text} border rounded-lg p-4 shadow-lg animate-slide-up`}
      role="alert"
      aria-live="polite"
    >
      <Icon className={`w-5 h-5 flex-shrink-0 mt-0.5 ${config.iconColor}`} />
      <p className="flex-1 text-sm font-medium">{message}</p>
      <button
        onClick={onClose}
        className="flex-shrink-0 text-current hover:opacity-75 focus:outline-none"
        aria-label="Close notification"
      >
        <FiX className="w-4 h-4" />
      </button>
    </div>
  );
};

export const ToastContainer = ({ toasts, onClose }) => (
  <div className="fixed bottom-4 right-4 z-50 space-y-2 max-w-sm">
    {toasts.map((toast) => (
      <Toast
        key={toast.id}
        {...toast}
        onClose={() => onClose(toast.id)}
      />
    ))}
  </div>
);

export default Toast;
