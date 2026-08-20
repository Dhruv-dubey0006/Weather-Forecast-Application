/**
 * Card Component
 * Flexible container for content with optional header and footer
 */

const Card = ({
  children,
  header,
  footer,
  title,
  subtitle,
  icon: Icon,
  className = '',
  hoverable = false,
  glass = false,
  padding = 'md',
  ...props
}) => {
  const paddingStyles = {
    sm: 'p-3',
    md: 'p-4 sm:p-6',
    lg: 'p-6 sm:p-8',
  };

  const baseStyles = `rounded-2xl transition-all duration-300 ${paddingStyles[padding]}`;

  const styleClasses = glass
    ? 'bg-white/8 backdrop-blur-xl border border-white/20 shadow-2xl'
    : 'bg-dark-800/50 shadow-2xl border border-white/10 backdrop-blur-sm';

  const hoverStyles = hoverable ? 'hover:shadow-2xl hover:bg-dark-800/70 hover:border-white/30 hover:scale-[1.01]' : '';

  return (
    <div className={`${baseStyles} ${styleClasses} ${hoverStyles} ${className}`} {...props}>
      {/* Header Section */}
      {(header || title) && (
        <div className="mb-4">
          {header ? (
            header
          ) : (
            <div className="flex items-start gap-3">
              {Icon && <Icon className="w-6 h-6 text-primary-400 flex-shrink-0 mt-1" />}
              <div>
                {title && <h3 className="text-lg font-semibold text-white">{title}</h3>}
                {subtitle && <p className="text-sm text-white/60 mt-1">{subtitle}</p>}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Content Section */}
      <div className={title || header ? '' : ''}>{children}</div>

      {/* Footer Section */}
      {footer && <div className="mt-4 pt-4 border-t border-white/10">{footer}</div>}
    </div>
  );
};

export default Card;
