/**
 * Input Component
 * Reusable text input with label, error handling, and icons
 */

import { forwardRef } from 'react';

const Input = forwardRef(
  (
    {
      label,
      error,
      hint,
      icon: Icon,
      iconPosition = 'left',
      type = 'text',
      size = 'md',
      fullWidth = false,
      disabled = false,
      className = '',
      containerClassName = '',
      ...props
    },
    ref
  ) => {
    const sizeStyles = {
      sm: 'px-3 py-1.5 text-sm',
      md: 'px-4 py-2 text-base',
      lg: 'px-4 py-3 text-lg',
    };

    const baseInputStyles =
      'w-full rounded-xl border-2 transition-all duration-200 focus:outline-none disabled:bg-dark-700 disabled:cursor-not-allowed bg-white/10 backdrop-blur-sm text-white placeholder-white/50';

    const borderStyles = error
      ? 'border-danger-500 focus:border-danger-400 focus:ring-2 focus:ring-danger-500/30'
      : 'border-white/20 focus:border-primary-400 focus:ring-2 focus:ring-primary-500/30';

    const inputClassName = `${baseInputStyles} ${borderStyles} ${sizeStyles[size]} ${className}`;

    const containerClasses = `${fullWidth ? 'w-full' : ''} ${containerClassName}`;

    const inputWithIconClasses = Icon ? `${iconPosition === 'left' ? 'pl-10' : 'pr-10'} ${inputClassName}` : inputClassName;

    return (
      <div className={containerClasses}>
        {label && (
          <label className="block text-sm font-medium text-white mb-2">
            {label}
          </label>
        )}

        <div className="relative">
          {Icon && (
            <div
              className={`absolute top-1/2 -translate-y-1/2 text-primary-400 pointer-events-none ${
                iconPosition === 'left' ? 'left-3' : 'right-3'
              }`}
            >
              <Icon className="w-5 h-5" />
            </div>
          )}

          <input
            ref={ref}
            type={type}
            disabled={disabled}
            className={inputWithIconClasses}
            aria-invalid={!!error}
            aria-describedby={error ? `${props.id}-error` : hint ? `${props.id}-hint` : undefined}
            {...props}
          />
        </div>

        {error && (
          <p id={`${props.id}-error`} className="text-danger-600 text-sm mt-1">
            {error}
          </p>
        )}

        {hint && (
          <p id={`${props.id}-hint`} className="text-white/60 text-sm mt-1">
            {hint}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

export default Input;
