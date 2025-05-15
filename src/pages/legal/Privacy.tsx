import React from 'react';
import { Link } from 'react-router-dom';
import { Lock } from 'lucide-react';

const Privacy: React.FC = () => {
  return (
    <div className="bg-gray-50 dark:bg-secondary-900 min-h-screen">
      <div className="container-custom py-12">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <Link 
              to="/legal" 
              className="text-primary-600 dark:text-primary-400 hover:underline"
            >
              ← Back to Legal
            </Link>
          </div>

          <div className="bg-white dark:bg-secondary-800 rounded-lg shadow-sm p-8">
            <div className="flex items-center mb-6">
              <Lock className="w-8 h-8 text-primary-600 mr-3" />
              <h1 className="text-3xl font-bold text-secondary-900 dark:text-white">
                Privacy Policy
              </h1>
            </div>

            <div className="prose dark:prose-invert max-w-none">
              <p className="lead">
                Your privacy is critically important to us. This Privacy Policy outlines our 
                practices regarding the collection, use, and disclosure of your information 
                when you use our Services.
              </p>

              <h2>1. Information We Collect</h2>
              <p>
                We collect several types of information for various purposes to provide and 
                improve our Services to you:
              </p>
              <ul>
                <li>Personal identification information (Name, email address, etc.)</li>
                <li>Transaction data</li>
                <li>Usage data</li>
                <li>Device and connection information</li>
              </ul>

              <h2>2. How We Use Your Information</h2>
              <p>
                We use the collected data for various purposes:
              </p>
              <ul>
                <li>To provide and maintain our Services</li>
                <li>To notify you about changes to our Services</li>
                <li>To provide customer support</li>
                <li>To detect and prevent fraud</li>
                <li>To comply with legal obligations</li>
              </ul>

              <h2>3. Data Security</h2>
              <p>
                We implement appropriate technical and organizational security measures to 
                protect your personal information, including:
              </p>
              <ul>
                <li>End-to-end encryption for sensitive data</li>
                <li>Regular security audits</li>
                <li>Access controls and authentication measures</li>
                <li>Secure data storage and transmission</li>
              </ul>

              <h2>4. Data Retention</h2>
              <p>
                We retain your personal information only for as long as necessary to fulfill 
                the purposes outlined in this Privacy Policy, unless a longer retention 
                period is required by law.
              </p>

              <h2>5. Your Rights</h2>
              <p>
                You have certain rights regarding your personal information:
              </p>
              <ul>
                <li>Right to access your personal information</li>
                <li>Right to correct inaccurate data</li>
                <li>Right to request deletion of your data</li>
                <li>Right to restrict processing of your data</li>
                <li>Right to data portability</li>
              </ul>

              <h2>6. Contact Us</h2>
              <p>
                For any questions about this Privacy Policy, please contact us at{' '}
                <a href="mailto:legal@fincrypt.celestialmaze.in">
                  legal@fincrypt.celestialmaze.in
                </a>
              </p>

              <div className="mt-8 p-4 bg-gray-50 dark:bg-secondary-700 rounded-lg">
                <p className="text-sm text-secondary-600 dark:text-gray-400">
                  Last updated: February 15, 2024
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Privacy;