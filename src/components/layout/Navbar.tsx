import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Wallet, BarChart2, Send, User, LogOut } from 'lucide-react';
import ThemeToggle from '../ui/ThemeToggle';
import CurrencySelector from '../CurrencySelector';
import { useCurrencyStore } from '../../store/currencyStore';

interface NavbarProps {
  isAuthenticated: boolean;
  onLogout: () => Promise<boolean>;
}

const Navbar: React.FC<NavbarProps> = ({ isAuthenticated, onLogout }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const { currency, setCurrency } = useCurrencyStore();
  
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);
  
  const handleLogout = async () => {
    await onLogout();
    closeMenu();
  };
  
  const navLinks = isAuthenticated
    ? [
        { to: '/dashboard', label: 'Dashboard', icon: <Wallet className="w-5 h-5" /> },
        { to: '/send-receive', label: 'Send/Receive', icon: <Send className="w-5 h-5" /> },
        { to: '/insights', label: 'Insights', icon: <BarChart2 className="w-5 h-5" /> },
        { to: '/profile', label: 'Profile', icon: <User className="w-5 h-5" /> },
      ]
    : [
        { to: '/', label: 'Home', icon: null },
        { to: '/about', label: 'About', icon: null },
        { to: '/contact', label: 'Contact', icon: null },
      ];
  
  const isActive = (path: string) => location.pathname === path;
  
  return (
    <nav className="bg-white dark:bg-secondary-900 shadow-sm sticky top-0 z-10">
      <div className="container-custom mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <Wallet className="w-7 h-7 text-primary-600" />
            <span className="text-xl font-bold text-secondary-900 dark:text-white">FinCrypt</span>
          </Link>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`text-sm font-medium transition-colors ${
                  isActive(link.to)
                    ? 'text-primary-600 dark:text-primary-400'
                    : 'text-secondary-700 hover:text-primary-600 dark:text-gray-300 dark:hover:text-primary-400'
                }`}
                onClick={closeMenu}
              >
                {link.label}
              </Link>
            ))}
            
            {isAuthenticated ? (
              <button
                onClick={handleLogout}
                className="text-sm font-medium text-secondary-700 hover:text-primary-600 dark:text-gray-300 dark:hover:text-primary-400 flex items-center space-x-1"
              >
                <LogOut className="w-4 h-4" />
                <span>Logout</span>
              </button>
            ) : (
              <Link 
                to="/login"
                className="btn btn-primary"
                onClick={closeMenu}
              >
                Login
              </Link>
            )}
            
            <CurrencySelector
              selectedCurrency={currency}
              onCurrencyChange={setCurrency}
            />
            
            <ThemeToggle />
          </div>
          
          {/* Mobile Menu Button */}
          <div className="flex items-center space-x-4 md:hidden">
            <CurrencySelector
              selectedCurrency={currency}
              onCurrencyChange={setCurrency}
            />
            <ThemeToggle />
            <button
              onClick={toggleMenu}
              className="p-1 rounded-md text-secondary-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-secondary-800 focus:outline-none"
            >
              {isMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
        
        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`flex items-center space-x-2 px-3 py-2 rounded-md ${
                  isActive(link.to)
                    ? 'bg-primary-50 dark:bg-secondary-800 text-primary-600 dark:text-primary-400'
                    : 'text-secondary-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-secondary-800'
                }`}
                onClick={closeMenu}
              >
                {link.icon}
                <span>{link.label}</span>
              </Link>
            ))}
            
            {isAuthenticated ? (
              <button
                onClick={handleLogout}
                className="w-full flex items-center space-x-2 px-3 py-2 rounded-md text-secondary-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-secondary-800"
              >
                <LogOut className="w-5 h-5" />
                <span>Logout</span>
              </button>
            ) : (
              <Link
                to="/login"
                className="block w-full text-center btn btn-primary"
                onClick={closeMenu}
              >
                Login
              </Link>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;