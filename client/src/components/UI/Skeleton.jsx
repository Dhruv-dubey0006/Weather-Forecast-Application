/**
 * Skeleton Component
 * Loading placeholder components for better UX
 */

const Skeleton = ({ className = '' }) => (
  <div className={`skeleton ${className}`} />
);

export const SkeletonText = ({ lines = 1, className = '' }) => (
  <div className={`space-y-2 ${className}`}>
    {Array.from({ length: lines }).map((_, i) => (
      <Skeleton
        key={i}
        className={`h-4 ${i === lines - 1 ? 'w-3/4' : 'w-full'}`}
      />
    ))}
  </div>
);

export const SkeletonAvatar = ({ size = 'md', className = '' }) => {
  const sizeMap = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
    xl: 'w-24 h-24',
  };

  return (
    <Skeleton
      className={`${sizeMap[size]} rounded-full ${className}`}
    />
  );
};

export const SkeletonCard = ({ className = '' }) => (
  <div className={`bg-white rounded-xl p-6 ${className}`}>
    <Skeleton className="h-8 w-1/3 mb-4" />
    <SkeletonText lines={3} className="mb-4" />
    <Skeleton className="h-12 w-full" />
  </div>
);

export const SkeletonWeatherCard = ({ className = '' }) => (
  <div className={`bg-gradient-to-br from-blue-400 to-indigo-600 rounded-xl p-6 text-white ${className}`}>
    <Skeleton className="h-12 w-1/4 mb-4 opacity-30" />
    <Skeleton className="h-24 w-24 rounded-full opacity-30 mb-4" />
    <Skeleton className="h-8 w-1/3 opacity-30" />
  </div>
);

export const SkeletonGrid = ({ columns = 3, count = 3, className = '' }) => (
  <div className={`grid grid-cols-${columns} gap-4 ${className}`}>
    {Array.from({ length: count }).map((_, i) => (
      <SkeletonCard key={i} />
    ))}
  </div>
);

export default Skeleton;
