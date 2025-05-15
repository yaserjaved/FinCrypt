import React from 'react';
import { Link } from 'react-router-dom';
import { Scale } from 'lucide-react';

const Compliance: React.FC = () => {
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
              <Scale className="w-8 h-8 text-primary-600 mr-3" />
              <h1 className="text-3xl font-bold text-secondary-900 dark:text-white">
                Compliance Policy
              </h1>
            </div>

            <div className="prose dark:prose-invert max-w-none">
              <p className="lead">
                FinCrypt is committed to maintaining the highest standards of regulatory 
                compliance and ethical business practices. This policy outlines our approach 
                to compliance and risk management.
              </p>

              <h2>1. Regulatory Framework</h2>
              <p>
                We adhere to various regulatory requirements and standards, including:
              </p>
              <ul>
                <li>Anti-Money Laundering (AML) regulations</li>
                <li>Know Your Customer (KYC) requirements</li>
                <li>Data protection and privacy laws</li>
                <li>Financial services regulations</li>
              </ul>

              <h2>2. Risk Management</h2>
              <p>
                Our risk management framework includes:
              </p>
              <ul>
                <li>Regular risk assessments</li>
                <li>Continuous monitoring systems</li>
                <li>Internal controls and audits</li>
                <li>Staff training and awareness programs</li>
              </ul>

              <h2>3. Security Standards</h2>
              <p>
                We maintain robust security measures:
              </p>
              <ul>
                <li>End-to-end encryption</li>
                <li>Multi-factor authentication</li>
                <li>Regular security audits</li>
                <li>Incident response procedures</li>
              </ul>

              <h2>4. Reporting and Transparency</h2>
              <p>
                We maintain transparent reporting practices:
              </p>
              <ul>
                <li>Regular compliance reports</li>
                <li>Incident disclosure procedures</li>
                <li>Audit trails and documentation</li>
                <li>Stakeholder communications</li>
              </ul>

              <h2>5. Contact Information</h2>
              <p>
                For compliance-related inquiries, please contact us at{' '}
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

export default Compliance;