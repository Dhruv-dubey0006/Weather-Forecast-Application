/**
 * Container Component
 * Responsive container for content with max-width and padding
 */

const Container = ({
  children,
  size = 'lg',
  className = '',
  ...props
}) => {
  const sizeMap = {
    sm: 'max-w-2xl',
    md: 'max-w-4xl',
    lg: 'max-w-7xl',
    xl: 'max-w-7xl',
    full: 'max-w-full',
  };

  return (
    <div
      className={`mx-auto px-4 sm:px-6 lg:px-8 ${sizeMap[size]} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export default Container;
