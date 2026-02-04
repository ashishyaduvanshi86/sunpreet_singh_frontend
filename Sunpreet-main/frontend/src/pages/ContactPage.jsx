import React, { useState } from 'react';
import { Mail, MapPin, Instagram, Youtube, Send, CheckCircle } from 'lucide-react';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      await axios.post(`${API}/contact`, formData);
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      console.error('Error submitting form:', err);
      setError('Something went wrong. Please try again or email us directly.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-[#0d2930]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
              Apply for Coaching
            </h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              Ready to transform your movement? Fill out the form below and I'll get back to you within 24-48 hours.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-20 bg-[#f5f0e8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-[#0d2930] mb-6">
                  Let's Connect
                </h2>
                <p className="text-[#3a4a4f] text-lg leading-relaxed">
                  Whether you're interested in 1:1 coaching, have questions about the Movement Freedom App, or just want to say hello—I'm here to help.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#bfa37c] flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-[#0d2930]" />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#0d2930] mb-1">Email</h3>
                    <a href="mailto:hello@heightperformance.com" className="text-[#3a4a4f] hover:text-[#bfa37c] transition-colors">
                      hello@heightperformance.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#bfa37c] flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-[#0d2930]" />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#0d2930] mb-1">Location</h3>
                    <p className="text-[#3a4a4f]">Remote coaching available worldwide</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-bold text-[#0d2930] mb-4">Follow Along</h3>
                <div className="flex gap-4">
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-full bg-[#0d2930] flex items-center justify-center text-white hover:bg-[#bfa37c] hover:text-[#0d2930] transition-all duration-300"
                  >
                    <Instagram className="w-6 h-6" />
                  </a>
                  <a
                    href="https://youtube.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-full bg-[#0d2930] flex items-center justify-center text-white hover:bg-[#bfa37c] hover:text-[#0d2930] transition-all duration-300"
                  >
                    <Youtube className="w-6 h-6" />
                  </a>
                </div>
              </div>

              {/* What to Expect */}
              <div className="bg-white rounded-lg p-6 shadow-md">
                <h3 className="font-bold text-[#0d2930] mb-4">What happens next?</h3>
                <ul className="space-y-3 text-[#3a4a4f]">
                  <li className="flex items-start gap-2">
                    <span className="text-[#bfa37c] font-bold">1.</span>
                    <span>I'll review your application within 24-48 hours</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#bfa37c] font-bold">2.</span>
                    <span>If it's a good fit, we'll schedule a free discovery call</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#bfa37c] font-bold">3.</span>
                    <span>We'll discuss your goals and create your custom plan</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white rounded-lg p-8 shadow-lg">
              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-10 h-10 text-green-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#0d2930] mb-4">Thank You!</h3>
                  <p className="text-[#3a4a4f] mb-6">
                    Your application has been received. I'll review it and get back to you within 24-48 hours.
                  </p>
                  <p className="text-[#3a4a4f] text-sm">
                    In the meantime, feel free to check out my <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-[#bfa37c] hover:underline">Instagram</a> for daily movement tips.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-8 px-6 py-3 border-2 border-[#0d2930] text-[#0d2930] font-semibold rounded-lg hover:bg-[#0d2930] hover:text-white transition-all duration-300"
                  >
                    Submit Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-[#0d2930] mb-2">
                      Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Your full name"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#bfa37c] focus:border-transparent outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-[#0d2930] mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="your@email.com"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#bfa37c] focus:border-transparent outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-[#0d2930] mb-2">
                      What are you interested in? *
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#bfa37c] focus:border-transparent outline-none transition-all bg-white"
                    >
                      <option value="">Select an option</option>
                      <option value="1:1 Coaching">1:1 Coaching</option>
                      <option value="Training App Question">Training App Question</option>
                      <option value="General Inquiry">General Inquiry</option>
                      <option value="Partnership/Collaboration">Partnership/Collaboration</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-[#0d2930] mb-2">
                      Tell me about yourself and your goals *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      placeholder="What brings you here? What are you hoping to achieve? Any relevant training history or injuries I should know about?"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#bfa37c] focus:border-transparent outline-none transition-all resize-none"
                    />
                  </div>
                  
                  {error && (
                    <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
                      {error}
                    </div>
                  )}
                  
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full px-6 py-4 bg-[#bfa37c] text-[#0d2930] font-semibold rounded-lg hover:bg-[#d4b88f] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <>
                        <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        Submitting...
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        SUBMIT APPLICATION
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default ContactPage;
