import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Shield, 
  Zap, 
  Globe, 
  Wallet, 
  BarChart, 
  Brain,
  ChevronRight,
  CheckCircle2
} from 'lucide-react';
import PriceDisplay from '../components/PriceDisplay';
import { Network } from '../types';
import { useCurrencyStore } from '../store/currencyStore';

const Home: React.FC = () => {
  const { currency } = useCurrencyStore();

  const features = [
    {
      icon: <Shield className="w-6 h-6" />,
      title: 'Advanced Security',
      description: 'Multi-layered security infrastructure with AI-powered fraud detection and real-time monitoring.',
      points: ['Biometric authentication', 'Real-time fraud detection', 'Multi-signature support']
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: 'Instant Settlements',
      description: 'Near-instantaneous cross-border transactions with optimized blockchain infrastructure.',
      points: ['24/7 instant transfers', 'Smart routing optimization', 'Real-time tracking']
    },
    {
      icon: <Globe className="w-6 h-6" />,
      title: 'Global Coverage',
      description: 'Worldwide support for multiple currencies and payment methods with regulatory compliance.',
      points: ['180+ countries supported', 'Multi-currency support', 'Regulatory compliance']
    }
  ];

  const testimonials = [
    {
      name: 'Sarah Chen',
      role: 'CFO at TechGrowth Inc.',
      image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=200',
      quote: 'FinCrypt has revolutionized how we handle international payments. The AI-driven security features give us peace of mind while conducting large transactions.'
    },
    {
      name: 'Marcus Rodriguez',
      role: 'Director of Operations, Global Trade Solutions',
      image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=200',
      quote: 'The platform\'s efficiency and transparency have significantly reduced our transaction processing time. The insights provided by their AI analytics are invaluable.'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-600 to-primary-900 text-white overflow-hidden">
        {/* Price Ticker */}
        <div className="absolute top-0 left-0 right-0 bg-black/20 backdrop-blur-sm">
          <div className="container-custom">
            <div className="flex items-center justify-between py-2 text-sm">
              <div className="flex items-center space-x-6">
                <div className="flex items-center space-x-2">
                  <span>ETH:</span>
                  <PriceDisplay network={Network.ETH_SEPOLIA} showChange={true} currency={currency} />
                </div>
                <div className="flex items-center space-x-2">
                  <span>MATIC:</span>
                  <PriceDisplay network={Network.POLYGON_MUMBAI} showChange={true} currency={currency} />
                </div>
                <div className="flex items-center space-x-2">
                  <span>SOL:</span>
                  <PriceDisplay network={Network.SOLANA_DEVNET} showChange={true} currency={currency} />
                </div>
              </div>
              <Link to="/insights" className="text-white/80 hover:text-white transition-colors">
                View Market Insights
              </Link>
            </div>
          </div>
        </div>

        <div className="container-custom relative py-24 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="max-w-2xl">
              <h1 className="text-4xl lg:text-5xl font-bold mb-6">
                Secure Cross-Border Payments with AI
              </h1>
              <p className="text-xl text-primary-100 mb-8">
                Experience seamless international transactions powered by blockchain technology and artificial intelligence.
              </p>
              <Link 
                to="/register" 
                className="inline-flex items-center px-6 py-3 bg-white text-primary-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
              >
                Get Started
                <ChevronRight className="w-5 h-5 ml-2" />
              </Link>
            </div>

            <div className="hidden lg:block">
              <div className="relative">
                <div className="absolute -top-20 -right-20 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl"></div>
                <div className="relative bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center space-x-3">
                      <Wallet className="w-6 h-6 text-primary-200" />
                      <span className="font-medium">Transaction Overview</span>
                    </div>
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 rounded-full bg-primary-200"></div>
                      <div className="w-2 h-2 rounded-full bg-primary-200/50"></div>
                      <div className="w-2 h-2 rounded-full bg-primary-200/30"></div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="p-4 bg-white/5 rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm text-white/70">Total Volume</span>
                        <span className="text-lg font-medium">$2.5M</span>
                      </div>
                      <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                        <div className="h-full w-3/4 bg-primary-400 rounded-full"></div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 bg-white/5 rounded-lg">
                        <span className="text-sm text-white/70">Success Rate</span>
                        <p className="text-lg font-medium">99.9%</p>
                      </div>
                      <div className="p-4 bg-white/5 rounded-lg">
                        <span className="text-sm text-white/70">Avg. Time</span>
                        <p className="text-lg font-medium">2.5s</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <Brain className="w-5 h-5 text-primary-200" />
                        <span className="text-sm">AI Protection</span>
                      </div>
                      <div className="w-12 h-6 bg-primary-400/20 rounded-full relative">
                        <div className="absolute right-1 top-1 w-4 h-4 bg-primary-200 rounded-full"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white dark:bg-secondary-900">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-secondary-900 dark:text-white mb-4">
              Enterprise-Grade Payment Infrastructure
            </h2>
            <p className="text-lg text-secondary-600 dark:text-gray-400">
              Our platform combines advanced blockchain technology with artificial intelligence for secure and efficient payments.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="card p-6 hover:shadow-lg transition-shadow">
                <div className="p-3 rounded-full bg-primary-50 dark:bg-primary-900/20 w-fit mb-5">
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
                      <CheckCircle2 className="w-4 h-4 text-success-500 mr-2" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-gray-50 dark:bg-secondary-800">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-secondary-900 dark:text-white mb-4">
              Trusted by Industry Leaders
            </h2>
            <p className="text-lg text-secondary-600 dark:text-gray-400">
              See why leading companies choose our platform
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="card p-6">
                <div className="flex items-center mb-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h4 className="font-medium text-secondary-900 dark:text-white">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-secondary-500 dark:text-gray-400">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
                <p className="text-secondary-600 dark:text-gray-300 italic">
                  "{testimonial.quote}"
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white dark:bg-secondary-900">
        <div className="container-custom">
          <div className="bg-gradient-to-br from-primary-600 to-primary-900 rounded-2xl p-12 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              Ready to Transform Your Payments?
            </h2>
            <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
              Join the future of cross-border payments with our AI-powered platform.
            </p>
            <Link 
              to="/register" 
              className="inline-flex items-center px-8 py-3 bg-white text-primary-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
            >
              Get Started
              <ChevronRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;