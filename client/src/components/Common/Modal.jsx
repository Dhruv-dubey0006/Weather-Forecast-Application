/**
 * Modal Component
 * Dialog modal with overlay, title, and actions
 */

import { useEffect } from 'react';
import { FiX } from 'react-icons/fi';
import Button from './Button';

const Modal = ({
  isOpen = false,
  onClose,
  title,
  children,
  footer,
  actions,
  size = 'md',
  closeOnOverlay = true,
  closeButton = true,
  className = '',
}) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const sizeStyles = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-xl',
    '2xl': 'max-w-2xl',
  };

  const handleOverlayClick = (e) => {
    if (closeOnOverlay && e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={handleOverlayClick}
    >
      <div className={`bg-white rounded-lg shadow-2xl w-full ${sizeStyles[size]} ${className}`}>
        {/* Header */}
        {(title || closeButton) && (
          <div className="flex items-center justify-between p-6 border-b border-dark-100">
            {title && (
              <h2 id="modal-title" className="text-xl font-semibold text-dark-900">
                {title}
              </h2>
            )}
            {closeButton && (
              <button
                onClick={onClose}
                className="ml-auto p-1 text-dark-500 hover:text-dark-900 focus:outline-none focus:ring-2 focus:ring-primary-500 rounded-lg"
                aria-label="Close modal"
              >
                <FiX className="w-6 h-6" />
              </button>
            )}
          </div>
        )}

        {/* Content */}
        <div className="p-6">{children}</div>

        {/* Footer */}
        {(footer || actions) && (
          <div className="px-6 py-4 border-t border-dark-100 flex gap-3 justify-end">
            {actions ? (
              actions
            ) : (
              footer
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Modal;
