/**
 * 404 Not Found Page
 */

import { Link } from 'react-router-dom';
import { Button } from '@/components/Common';
import { Section, Container } from '@/layouts';

const NotFound = () => {
  return (
    <Section spacing="xl" className="flex items-center justify-center min-h-screen">
      <Container>
        <div className="text-center">
          {/* 404 Number */}
          <h1 className="text-9xl font-bold text-primary-600">404</h1>

          {/* Title */}
          <h2 className="text-4xl font-bold text-dark-900 mt-4">
            Page Not Found
          </h2>

          {/* Description */}
          <p className="text-lg text-dark-500 mt-4">
            Oops! The page you're looking for seems to have wandered off like a weather system.
          </p>

          {/* Return Button */}
          <div className="mt-8">
            <Link to="/">
              <Button variant="primary" size="lg">
                Back to Home
              </Button>
            </Link>
          </div>

          {/* Decorative Element */}
          <div className="mt-12 text-6xl">☁️</div>
        </div>
      </Container>
    </Section>
  );
};

export default NotFound;
