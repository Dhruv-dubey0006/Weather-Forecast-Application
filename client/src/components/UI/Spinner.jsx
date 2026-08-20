/**
 * Spinner Component
 * Loading spinner with different sizes and variants
 */

const Spinner = ({
  size = 'md',
  variant = 'primary',
  className = '',
}) => {
  const sizeMap = {
    sm: 'w-4 h-4 border-2',
    md: 'w-8 h-8 border-2',
    lg: 'w-12 h-12 border-3',
    xl: 'w-16 h-16 border-4',
  };

  const colorMap = {
    primary: 'border-primary-600 border-t-primary-300',
    secondary: 'border-secondary-600 border-t-secondary-300',
    white: 'border-white border-t-white/30',
    dark: 'border-dark-900 border-t-dark-300',
  };

  return (
    <div
      className={`spinner ${sizeMap[size]} ${colorMap[variant]} ${className}`}
      role="status"
      aria-label="Loading"
    >
      <span className="sr-only">Loading...</span>
    </div>
  );
};

export const SpinnerOverlay = ({ isLoading, children }) => (
  <div className="relative">
    {isLoading && (
      <div className="absolute inset-0 bg-white/50 rounded-lg flex items-center justify-center z-10">
        <Spinner size="lg" />
      </div>
    )}
    {children}
  </div>
);

export const FullPageSpinner = ({ loading = true }) => {
  if (!loading) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-8 flex flex-col items-center gap-4">
        <Spinner size="xl" />
        <p className="text-dark-600">Loading...</p>
      </div>
    </div>
  );
};

export default Spinner;
