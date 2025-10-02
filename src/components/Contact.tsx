'use client';

import React, { useState, ChangeEvent, FormEvent } from 'react';

interface FormData {
  name: string;
  email: string;
  message: string;
}

const Contact: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    setIsLoading(true);
    setStatus('');

    if (!formData.name || !formData.email || !formData.message) {
      setStatus('Please ensure all fields are filled out correctly before submitting.');
      setIsLoading(false);
      return;
    }

    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    console.log("Form Submitted:", formData);

    // FIX: Replaced ' with &apos; to resolve unescaped entity error
    setStatus('Thank you! We&apos;ve received your inquiry and will respond within 24 hours.');
    setFormData({ name: '', email: '', message: '' });
    setIsLoading(false);
  };

  return (
    <section id="contact" className="relative py-20 sm:py-32 bg-[#1F2937]/30 backdrop-blur-sm border-t border-gray-700/50">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <span className="text-blue-400 uppercase tracking-widest text-sm font-bold">Let&apos;s Connect</span>
        <h2 className="text-4xl sm:text-5xl font-bold mt-2 mb-6 text-white">Ready to Start Your Project?</h2>
        <p className="text-gray-400 text-lg mb-10">
          {/* FIX: Replaced ' with &apos; in "We're" and "we'll" to resolve unescaped entity errors */}
          Tell us about your idea. We&apos;re ready to turn your vision into a digital reality. Fill out the form below and we&apos;ll be in touch quickly.
        </p>
        <form onSubmit={handleSubmit} className="space-y-6 text-left">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-1">Your Name</label>
            <input
              type="text"
              id="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-[#10141b]/80 backdrop-blur-sm border border-gray-700/50 rounded-lg text-white focus:ring-blue-500 focus:border-blue-500 transition duration-200 shadow-inner"
              required
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-1">Work Email</label>
            <input
              type="email"
              id="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-[#10141b]/80 backdrop-blur-sm border border-gray-700/50 rounded-lg text-white focus:ring-blue-500 focus:border-blue-500 transition duration-200 shadow-inner"
              required
            />
          </div>
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-1">Project Details</label>
            <textarea
              id="message"
              rows={4}
              value={formData.message}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-[#10141b]/80 backdrop-blur-sm border border-gray-700/50 rounded-lg text-white focus:ring-blue-500 focus:border-blue-500 transition duration-200 shadow-inner"
              placeholder="I need a modern portfolio website..."
              required
            />
          </div>
          <button
            type="submit"
            disabled={isLoading}
            className="w-full px-6 py-3 text-lg font-semibold text-white bg-blue-600 rounded-xl shadow-lg hover:bg-blue-500 transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-4 focus:ring-blue-500 focus:ring-opacity-50"
          >
            {isLoading ? 'Sending Message...' : 'Send Inquiry'}
          </button>
          <div className="mt-4 text-center" id="contact-status">
            {status && (
              <p className={`font-medium ${status.includes('Thank you') ? 'text-green-400' : 'text-red-400'}`}>
                {status}
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
};

export default Contact;
