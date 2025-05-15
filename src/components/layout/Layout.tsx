import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import { Toaster } from 'react-hot-toast';

interface LayoutProps {
  children: React.ReactNode;
  isAuthenticated: boolean;
  onLogout: () => Promise<boolean>;
}

const Layout: React.FC<LayoutProps> = ({ children, isAuthenticated, onLogout }) => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar isAuthenticated={isAuthenticated} onLogout={onLogout} />
      <main className="flex-grow">{children}</main>
      <Footer />
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 5000,
          style: {
            background: 'var(--color-bg-toast)',
            color: 'var(--color-text-toast)',
            borderRadius: '0.5rem',
          },
          success: {
            style: {
              '--color-bg-toast': 'var(--tw-colors-success-50)',
              '--color-text-toast': 'var(--tw-colors-success-700)',
            } as any,
          },
          error: {
            style: {
              '--color-bg-toast': 'var(--tw-colors-error-50)',
              '--color-text-toast': 'var(--tw-colors-error-700)',
            } as any,
          },
        }}
      />
    </div>
  );
};

export default Layout;