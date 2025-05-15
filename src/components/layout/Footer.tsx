import React from 'react';
import { Link } from 'react-router-dom';
import { Wallet, Github, Linkedin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white dark:bg-secondary-900 border-t border-gray-200 dark:border-secondary-800">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center space-x-2">
              <Wallet className="w-7 h-7 text-primary-600" />
              <span className="text-xl font-bold text-secondary-900 dark:text-white">FinCrypt</span>
            </Link>
            <p className="mt-4 text-sm text-secondary-600 dark:text-gray-400">
              An AI-Integrated Blockchain Framework for Secure and Efficient Cross-Border Payments
            </p>
            <div className="mt-6 flex space-x-4">
              <a 
                href="https://github.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-secondary-400 hover:text-primary-600 transition-colors" 
                aria-label="Github"
              >
                <Github className="w-5 h-5" />
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-secondary-400 hover:text-primary-600 transition-colors" 
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-secondary-900 dark:text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2">
              <li>
                <Link to="/about" className="text-secondary-500 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 text-sm">
                  About
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-secondary-500 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 text-sm">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          
          {/* Legal */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-secondary-900 dark:text-white">
              Legal
            </h3>
            <ul className="mt-4 space-y-2">
              <li>
                <Link to="/legal/terms" className="text-secondary-500 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 text-sm">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link to="/legal/privacy" className="text-secondary-500 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 text-sm">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/legal/compliance" className="text-secondary-500 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 text-sm">
                  Compliance
                </Link>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-secondary-800">
          <p className="text-sm text-secondary-500 dark:text-gray-400 text-center">
            &copy; {new Date().getFullYear()} FinCrypt. All rights reserved. This is a testnet-only demonstration project.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;