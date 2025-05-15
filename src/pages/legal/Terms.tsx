import React from 'react';
import { Link } from 'react-router-dom';
import { Shield } from 'lucide-react';

const Terms: React.FC = () => {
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
              <Shield className="w-8 h-8 text-primary-600 mr-3" />
              <h1 className="text-3xl font-bold text-secondary-900 dark:text-white">
                Terms of Service
              </h1>
            </div>

            <div className="prose dark:prose-invert max-w-none">
              <p className="lead">
                These Terms of Service ("Terms") govern your access to and use of FinCrypt's 
                services, including our website, mobile applications, and payment processing 
                services (collectively, the "Services").
              </p>

              <h2>1. Acceptance of Terms</h2>
              <p>
                By accessing or using our Services, you agree to be bound by these Terms. If 
                you disagree with any part of the terms, you may not access the Services.
              </p>

              <h2>2. Description of Services</h2>
              <p>
                FinCrypt provides blockchain-based payment processing services, including but 
                not limited to:
              </p>
              <ul>
                <li>Cross-border payment processing</li>
                <li>Digital wallet services</li>
                <li>AI-powered fraud detection</li>
                <li>Transaction monitoring and analytics</li>
              </ul>

              <h2>3. User Responsibilities</h2>
              <p>
                You are responsible for:
              </p>
              <ul>
                <li>Maintaining the confidentiality of your account credentials</li>
                <li>All activities that occur under your account</li>
                <li>Ensuring your use of the Services complies with applicable laws</li>
                <li>Providing accurate and complete information</li>
              </ul>

              <h2>4. Intellectual Property</h2>
              <p>
                The Services and their original content, features, and functionality are owned 
                by FinCrypt and are protected by international copyright, trademark, patent, 
                trade secret, and other intellectual property laws.
              </p>

              <h2>5. Privacy</h2>
              <p>
                Your privacy is important to us. Our Privacy Policy explains how we collect, 
                use, and protect your personal information when you use our Services.
              </p>

              <h2>6. Limitation of Liability</h2>
              <p>
                In no event shall FinCrypt be liable for any indirect, incidental, special, 
                consequential, or punitive damages, including without limitation, loss of 
                profits, data, use, goodwill, or other intangible losses.
              </p>

              <h2>7. Changes to Terms</h2>
              <p>
                We reserve the right to modify or replace these Terms at any time. We will 
                provide notice of any changes by posting the new Terms on this page.
              </p>

              <h2>8. Contact Us</h2>
              <p>
                If you have any questions about these Terms, please contact us at{' '}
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

export default Terms;