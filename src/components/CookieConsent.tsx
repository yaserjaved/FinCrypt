import React, { useEffect, useState } from 'react';
import Cookies from 'js-cookie';
import { X } from 'lucide-react';

const CookieConsent: React.FC = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const consent = Cookies.get('cookie-consent');
    if (!consent) {
      setShow(true);
    }
  }, []);

  const handleAccept = () => {
    Cookies.set('cookie-consent', 'accepted', { expires: 365 });
    setShow(false);
  };

  const handleDecline = () => {
    Cookies.set('cookie-consent', 'declined', { expires: 7 });
    setShow(false);
  };

  if (!show) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white dark:bg-secondary-800 shadow-lg border-t border-gray-200 dark:border-secondary-700 z-50">
      <div className="container-custom py-4 px-4">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-secondary-900 dark:text-white mb-2">
              We value your privacy
            </h3>
            <p className="text-secondary-600 dark:text-gray-400 text-sm">
              We use cookies to enhance your browsing experience, serve personalized content, and analyze our traffic. 
              By clicking "Accept All", you consent to our use of cookies.
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <button
              onClick={handleDecline}
              className="btn btn-secondary text-sm"
            >
              Decline
            </button>
            <button
              onClick={handleAccept}
              className="btn btn-primary text-sm"
            >
              Accept All
            </button>
          </div>
          <button
            onClick={handleDecline}
            className="absolute top-2 right-2 md:hidden p-2 text-secondary-500 hover:text-secondary-700 dark:text-gray-400 dark:hover:text-gray-300"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CookieConsent;