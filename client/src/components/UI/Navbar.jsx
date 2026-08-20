/**
 * Navbar Component
 * Main navigation bar with logo, search, and theme toggle
 */

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiMenu, FiX, FiMoon, FiSun, FiLogOut } from 'react-icons/fi';
import { useDispatch, useSelector } from 'react-redux';
import { toggleTheme } from '@/redux/slices/themeSlice';
import { logout } from '@/redux/slices/authSlice';
import { addToast } from '@/redux/slices/uiSlice';
import { Button } from '../Common';

const Navbar = ({ onSearchClick }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isDark = useSelector((state) => state.theme.isDark);
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleThemeToggle = () => {
    dispatch(toggleTheme());
  };

  const handleLogout = () => {
    dispatch(logout());
    dispatch(addToast({ message: 'You have been logged out', type: 'info' }));
    navigate('/login');
  };

  return (
    <nav className="sticky top-0 z-40 bg-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 font-bold text-2xl text-primary-600 hover:text-primary-700"
          >
            <span className="text-3xl">🌤️</span>
            Weather
          </Link>

          {isAuthenticated && (
            <div className="hidden md:flex items-center gap-4">
              <span className="text-dark-700 font-medium">Hi, {user?.name?.split(' ')[0]}</span>
              <Button variant="ghost" size="sm" icon={FiLogOut} onClick={handleLogout}>
                Logout
              </Button>
            </div>
          )}
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4 border-t border-dark-100">
            <button
              onClick={() => {
                onSearchClick();
                setMobileMenuOpen(false);
              }}
              className="w-full mt-4 px-4 py-2 rounded-lg bg-dark-100 hover:bg-dark-200 text-dark-900"
            >
              Search
            </button>
          </div>
        )}

        {/* Mobile auth status (always visible even without opening the menu) */}
        {isAuthenticated && (
          <div className="md:hidden pb-3 flex items-center justify-between">
            <span className="text-dark-700 text-sm font-medium">Hi, {user?.name?.split(' ')[0]}</span>
            <Button variant="ghost" size="sm" icon={FiLogOut} onClick={handleLogout}>
              Logout
            </Button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
