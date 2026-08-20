/**
 * Section Component
 * Reusable section wrapper with title and description
 */

import Container from './Container';

const Section = ({
  children,
  title,
  subtitle,
  className = '',
  containerSize = 'lg',
  spacing = 'lg',
  ...props
}) => {
  const spacingMap = {
    sm: 'py-4',
    md: 'py-8',
    lg: 'py-12',
    xl: 'py-16',
  };

  return (
    <section className={`${spacingMap[spacing]} ${className}`} {...props}>
      <Container size={containerSize}>
        {(title || subtitle) && (
          <div className="mb-8 sm:mb-12">
            {title && <h2 className="text-3xl sm:text-4xl font-bold text-dark-900">{title}</h2>}
            {subtitle && <p className="text-lg text-dark-600 mt-2">{subtitle}</p>}
          </div>
        )}
        {children}
      </Container>
    </section>
  );
};

export default Section;
