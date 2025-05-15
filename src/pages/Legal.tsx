import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Lock, Scale } from 'lucide-react';

const Legal: React.FC = () => {
  const legalDocs = [
    {
      title: 'Terms of Service',
      icon: <Shield className="w-6 h-6" />,
      description: 'Our terms and conditions for using FinCrypt services',
      lastUpdated: 'February 15, 2024',
      path: '/legal/terms'
    },
    {
      title: 'Privacy Policy',
      icon: <Lock className="w-6 h-6" />,
      description: 'How we collect, use, and protect your data',
      lastUpdated: 'February 15, 2024',
      path: '/legal/privacy'
    },
    {
      title: 'Compliance',
      icon: <Scale className="w-6 h-6" />,
      description: 'Our regulatory compliance and certifications',
      lastUpdated: 'February 15, 2024',
      path: '/legal/compliance'
    }
  ];

  return (
    <div className="bg-gray-50 dark:bg-secondary-900 min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-hero-pattern text-white py-20">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-600/90 to-primary-900/90"></div>
        <div className="container-custom relative">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl font-bold mb-6">
              Legal Information
            </h1>
            <p className="text-xl text-primary-100">
              Transparency and compliance are at the core of our operations. Review our 
              legal documentation and policies.
            </p>
          </div>
        </div>
      </section>

      <div className="container-custom py-12">
        {/* Legal Documents Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {legalDocs.map((doc, index) => (
            <Link 
              key={index} 
              to={doc.path}
              className="card p-6 hover:shadow-lg transition-all duration-300"
            >
              <div className="flex items-center mb-4">
                <div className="p-3 rounded-lg bg-primary-50 dark:bg-primary-900/20 mr-4">
                  {doc.icon}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-secondary-900 dark:text-white">
                    {doc.title}
                  </h3>
                  <p className="text-sm text-secondary-500 dark:text-gray-400">
                    Last updated: {doc.lastUpdated}
                  </p>
                </div>
              </div>
              <p className="text-secondary-600 dark:text-gray-400">
                {doc.description}
              </p>
            </Link>
          ))}
        </div>

        {/* Contact Information */}
        <div className="card p-8">
          <h2 className="text-2xl font-bold text-secondary-900 dark:text-white mb-6">
            Legal Contact
          </h2>
          <p className="text-secondary-600 dark:text-gray-400 mb-4">
            For legal inquiries or concerns, please contact our legal team at:
          </p>
          <a 
            href="mailto:legal@fincrypt.celestialmaze.in"
            className="text-primary-600 dark:text-primary-400 hover:underline"
          >
            legal@fincrypt.celestialmaze.in
          </a>
        </div>
      </div>
    </div>
  );
};

export default Legal;