import React from 'react';
import { Shield, Brain, Globe, Zap, Lock, ChevronRight } from 'lucide-react';

const About: React.FC = () => {
  const features = [
    {
      icon: <Brain className="w-12 h-12 text-primary-600" />,
      title: 'AI-Powered Intelligence',
      description: 'Advanced machine learning algorithms analyze transaction patterns, predict market trends, and detect potential fraud in real-time.',
      points: [
        'Real-time fraud detection with 99.9% accuracy',
        'Market sentiment analysis and predictions',
        'Smart routing for optimal transaction paths',
        'Automated risk assessment and mitigation'
      ]
    },
    {
      icon: <Shield className="w-12 h-12 text-primary-600" />,
      title: 'Enterprise-Grade Security',
      description: 'Multi-layered security infrastructure ensures your assets are protected with the highest industry standards.',
      points: [
        'Multi-signature wallet support',
        'Hardware security module integration',
        'Regular security audits and penetration testing',
        'Compliance with global security standards'
      ]
    },
    {
      icon: <Globe className="w-12 h-12 text-primary-600" />,
      title: 'Global Infrastructure',
      description: 'Distributed network architecture ensures high availability and fast transaction processing worldwide.',
      points: [
        'Global node distribution',
        'Cross-chain interoperability',
        'Multi-currency support',
        'Regulatory compliance in major jurisdictions'
      ]
    }
  ];

  const faqItems = [
    {
      question: 'How does FinCrypt ensure transaction security?',
      answer: 'FinCrypt employs multiple layers of security, including AI-powered fraud detection, multi-signature authentication, and real-time transaction monitoring. Our system uses advanced encryption protocols and is regularly audited by third-party security firms.'
    },
    {
      question: 'What makes FinCrypt\'s AI technology unique?',
      answer: 'Our proprietary AI algorithms analyze millions of data points in real-time to detect patterns, predict market movements, and identify potential security threats. This allows us to provide unparalleled security and market insights while optimizing transaction routing and costs.'
    },
    {
      question: 'Which blockchain networks does FinCrypt support?',
      answer: 'FinCrypt supports major blockchain networks including Ethereum, Polygon, and Solana, with plans to expand to additional networks. Our smart routing technology automatically selects the most efficient network for each transaction.'
    },
    {
      question: 'How does the market prediction system work?',
      answer: 'Our AI-driven market prediction system analyzes historical data, market sentiment, on-chain metrics, and external factors to generate accurate price predictions and trading insights. The system continuously learns and adapts to market conditions.'
    },
    {
      question: 'What are the transaction fees?',
      answer: 'Transaction fees vary based on the network and transaction type. Our smart routing technology automatically selects the most cost-effective path while maintaining optimal speed and security. Users can also choose different fee tiers based on their needs.'
    },
    {
      question: 'How does FinCrypt ensure regulatory compliance?',
      answer: 'We maintain strict compliance with global regulatory requirements, including KYC/AML procedures, and regularly update our systems to adapt to new regulations. Our platform is designed to meet the highest compliance standards across jurisdictions.'
    }
  ];

  return (
    <div className="bg-white dark:bg-secondary-900">
      {/* Hero Section */}
      <section className="relative bg-hero-pattern text-white py-20">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-600/90 to-primary-900/90"></div>
        <div className="container-custom relative">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl font-bold mb-6">
              Next-Generation Blockchain Framework
            </h1>
            <p className="text-xl text-primary-100">
              FinCrypt combines artificial intelligence with blockchain technology to 
              create a secure, efficient, and intelligent payment infrastructure for 
              the future of finance.
            </p>
          </div>
        </div>
      </section>

      {/* Technology Overview */}
      <section className="py-20">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-secondary-900 dark:text-white mb-4">
              Powered by Advanced Technology
            </h2>
            <p className="text-lg text-secondary-600 dark:text-gray-400">
              Our platform leverages cutting-edge artificial intelligence and blockchain 
              technology to provide unparalleled security, efficiency, and insights.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="card p-6">
                <div className="mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-secondary-900 dark:text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-secondary-600 dark:text-gray-400 mb-4">
                  {feature.description}
                </p>
                <ul className="space-y-2">
                  {feature.points.map((point, idx) => (
                    <li key={idx} className="flex items-center text-sm text-secondary-600 dark:text-gray-400">
                      <ChevronRight className="w-4 h-4 text-primary-600 mr-2 flex-shrink-0" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-20 bg-gray-50 dark:bg-secondary-800">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="card p-6 text-center">
              <div className="text-3xl font-bold text-primary-600 mb-2">99.9%</div>
              <div className="text-secondary-600 dark:text-gray-400">Uptime</div>
            </div>
            <div className="card p-6 text-center">
              <div className="text-3xl font-bold text-primary-600 mb-2">2.5s</div>
              <div className="text-secondary-600 dark:text-gray-400">Avg. Transaction Time</div>
            </div>
            <div className="card p-6 text-center">
              <div className="text-3xl font-bold text-primary-600 mb-2">$2.5M+</div>
              <div className="text-secondary-600 dark:text-gray-400">Daily Volume</div>
            </div>
            <div className="card p-6 text-center">
              <div className="text-3xl font-bold text-primary-600 mb-2">180+</div>
              <div className="text-secondary-600 dark:text-gray-400">Countries Supported</div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-secondary-900 dark:text-white mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-secondary-600 dark:text-gray-400">
              Learn more about how FinCrypt works and how it can benefit your business
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <div className="space-y-4">
              {faqItems.map((item, index) => (
                <details
                  key={index}
                  className="card p-6 group"
                >
                  <summary className="list-none flex justify-between items-center cursor-pointer">
                    <h3 className="text-lg font-medium text-secondary-900 dark:text-white">
                      {item.question}
                    </h3>
                    <ChevronRight className="w-5 h-5 text-secondary-500 group-open:rotate-90 transition-transform" />
                  </summary>
                  <p className="mt-4 text-secondary-600 dark:text-gray-400">
                    {item.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-50 dark:bg-secondary-800">
        <div className="container-custom">
          <div className="bg-gradient-to-br from-primary-600 to-primary-900 rounded-2xl p-12 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              Ready to Experience the Future of Finance?
            </h2>
            <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
              Join thousands of businesses and individuals who are already using 
              FinCrypt for secure, efficient cross-border payments.
            </p>
            <div className="flex justify-center space-x-4">
              <a 
                href="/register" 
                className="btn bg-white text-primary-700 hover:bg-gray-50"
              >
                Get Started
              </a>
              <a 
                href="/contact" 
                className="btn bg-primary-700 text-white hover:bg-primary-800"
              >
                Contact Sales
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;