/**
 * Main Layout Component
 * Wrapper component for main app content with Navbar and Footer
 */

import { useSelector, useDispatch } from 'react-redux';
import Navbar from '@/components/UI/Navbar';
import { ToastContainer } from '@/components/UI/Toast';
import { removeToast } from '@/redux/slices/uiSlice';

const MainLayout = ({ children, onSearchClick }) => {
  const dispatch = useDispatch();
  const toasts = useSelector((state) => state.ui.toasts);
  const isDark = useSelector((state) => state.theme.isDark);

  return (
    <div className={isDark ? 'dark' : ''}>
      <div className="min-h-screen bg-dark-50 dark:bg-dark-900 text-dark-900 dark:text-dark-50 transition-colors">
        <Navbar onSearchClick={onSearchClick} />

        {/* Main Content */}
        <main className="flex-1">
          {children}
        </main>

        {/* Footer */}
        <footer className="bg-white dark:bg-dark-800 border-t border-dark-200 dark:border-dark-700 py-8 mt-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center text-dark-600 dark:text-dark-400">
              <p>© 2024 Weather Forecast. Made with 💙 using React & Vite</p>
              <p className="text-sm mt-2">
                Weather data provided by{' '}
                <a
                  href="https://www.weatherapi.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-600 hover:text-primary-700 font-medium"
                >
                  WeatherAPI.com
                </a>
              </p>
            </div>
          </div>
        </footer>

        {/* Toast Container */}
        <ToastContainer toasts={toasts} onClose={(id) => dispatch(removeToast(id))} />
      </div>
    </div>
  );
};

export default MainLayout;
