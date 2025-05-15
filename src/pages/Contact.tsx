import React, { useState } from 'react';
import { Mail, Send, MessageSquare, Info } from 'lucide-react';
import toast from 'react-hot-toast';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      toast.success('Message sent successfully! We\'ll get back to you soon.');
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
    } catch (error) {
      toast.error('Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-50 dark:bg-secondary-900 min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-hero-pattern text-white py-20">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-600/90 to-primary-900/90"></div>
        <div className="container-custom relative">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl font-bold mb-6">
              Get in Touch
            </h1>
            <p className="text-xl text-primary-100">
              Have questions about our platform? Our team is here to help you transform 
              your payment infrastructure.
            </p>
          </div>
        </div>
      </section>

      <div className="container-custom py-12">
        <div className="max-w-3xl mx-auto">
          {/* Contact Information */}
          <div className="card p-6 mb-8">
            <h2 className="text-xl font-semibold text-secondary-900 dark:text-white mb-6">
              Contact Information
            </h2>
            
            <div className="flex items-start">
              <div className="p-2 bg-primary-50 dark:bg-primary-900/20 rounded-lg mr-4">
                <Mail className="w-5 h-5 text-primary-600 dark:text-primary-400" />
              </div>
              <div>
                <h3 className="font-medium text-secondary-900 dark:text-white mb-1">
                  Email
                </h3>
                <a 
                  href="mailto:info@fincrypt.celestialmaze.in" 
                  className="text-secondary-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400"
                >
                  info@fincrypt.celestialmaze.in
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="card p-6">
            <h2 className="text-xl font-semibold text-secondary-900 dark:text-white mb-6">
              Send us a Message
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="label">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="input"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="label">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="input"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="label">
                  Subject
                </label>
                <select
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="input"
                >
                  <option value="">Select a subject</option>
                  <option value="general">General Inquiry</option>
                  <option value="support">Technical Support</option>
                  <option value="feedback">Feedback</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="label">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="input resize-none"
                  placeholder="How can we help you?"
                ></textarea>
              </div>

              <div className="flex items-center justify-between">
                <p className="text-sm text-secondary-500 dark:text-gray-400">
                  <MessageSquare className="w-4 h-4 inline mr-1" />
                  We'll respond within 24 hours
                </p>
                <button
                  type="submit"
                  disabled={loading}
                  className="btn btn-primary"
                >
                  {loading ? (
                    <div className="flex items-center">
                      <svg className="animate-spin h-5 w-5 mr-2" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Sending...
                    </div>
                  ) : (
                    <>
                      <Send className="w-5 h-5 mr-2" />
                      Send Message
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>

          {/* FAQ Section */}
          <div className="mt-12">
            <h2 className="text-xl font-semibold text-secondary-900 dark:text-white mb-6">
              Frequently Asked Questions
            </h2>

            <div className="space-y-4">
              <details className="card p-6">
                <summary className="font-medium text-secondary-900 dark:text-white cursor-pointer">
                  How quickly can I get started with FinCrypt?
                </summary>
                <p className="mt-4 text-secondary-600 dark:text-gray-400">
                  You can start using FinCrypt immediately after completing our simple 
                  registration process. Our platform is designed for quick onboarding 
                  while maintaining high security standards.
                </p>
              </details>

              <details className="card p-6">
                <summary className="font-medium text-secondary-900 dark:text-white cursor-pointer">
                  What security measures do you have in place?
                </summary>
                <p className="mt-4 text-secondary-600 dark:text-gray-400">
                  We employ multiple layers of security including AI-powered fraud 
                  detection, multi-factor authentication, and end-to-end encryption. 
                  Our platform is regularly audited by third-party security firms.
                </p>
              </details>

              <details className="card p-6">
                <summary className="font-medium text-secondary-900 dark:text-white cursor-pointer">
                  How does the AI-powered fraud detection work?
                </summary>
                <p className="mt-4 text-secondary-600 dark:text-gray-400">
                  Our AI system analyzes transaction patterns in real-time to detect 
                  and prevent fraudulent activities. It continuously learns from new 
                  data to improve its accuracy and effectiveness.
                </p>
              </details>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;