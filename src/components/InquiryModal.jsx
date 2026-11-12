import React, { useState } from 'react';

export default function ProjectInquiryModal({ isOpen, onClose }) {
  // Form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: 'Residential Architecture',
    budget: '50k - 150k',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    try {
      // OPTION A: Using Formspree (Easiest backend-free solution)
      // Replace 'YOUR_FORM_ID' with your actual Formspree form endpoint ID (e.g., 'xxyzdqwa')
      const response = await fetch('https://formspree.io/f/xoeeryno', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setIsSubmitted(true);
      } else {
        throw new Error('Failed to send inquiry. Please try again.');
      }

      /* 
        OPTION B: If you have your own custom backend API endpoint:
        const response = await fetch('/api/inquiries', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        });
        if (!response.ok) throw new Error('Server error');
        setIsSubmitted(true);
      */

    } catch (err) {
      setError(err.message || 'Something went wrong. Please reach out via WhatsApp or email.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 font-sans">
      {/* Backdrop */}
      <div 
        onClick={onClose}
        className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
      />

      {/* Modal Container */}
      <div className="relative z-10 w-full max-w-2xl bg-[#F7F5F0] text-stone-900 shadow-2xl rounded-sm max-h-[90vh] overflow-y-auto p-8 sm:p-12">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 text-stone-500 hover:text-stone-900 text-sm tracking-widest uppercase focus:outline-none"
        >
          ✕ Close
        </button>

        {!isSubmitted ? (
          <div>
            {/* Header Text */}
            <div className="mb-8">
              <span className="text-[10px] font-mono tracking-[0.25em] text-stone-500 uppercase block mb-1">
                Inquiry
              </span>
              <h2 className="text-3xl font-serif text-stone-900">Start a Project</h2>
              <p className="text-xs text-stone-600 mt-2 font-light">
                Complete the details below to initiate an architectural consultation with our studio.
              </p>
            </div>

            {/* Error Message */}
            {error && (
              <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 text-xs">
                {error}
              </div>
            )}

            {/* Form Fields */}
            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] font-mono tracking-widest text-stone-500 uppercase mb-2">
                    Your Name *
                  </label>
                  <input 
                    type="text" 
                    name="name" 
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g., Alexander Mwangi"
                    className="w-full bg-transparent border-b border-stone-400 py-2 text-sm text-stone-900 focus:outline-none focus:border-stone-900 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-mono tracking-widest text-stone-500 uppercase mb-2">
                    Email Address *
                  </label>
                  <input 
                    type="email" 
                    name="email" 
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="alexander@example.com"
                    className="w-full bg-transparent border-b border-stone-400 py-2 text-sm text-stone-900 focus:outline-none focus:border-stone-900 transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] font-mono tracking-widest text-stone-500 uppercase mb-2">
                    Project Type
                  </label>
                  <select 
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleChange}
                    className="w-full bg-transparent border-b border-stone-400 py-2 text-sm text-stone-900 focus:outline-none focus:border-stone-900 transition-colors cursor-pointer"
                  >
                    <option value="Residential Architecture">Residential Architecture</option>
                    <option value="Interior Design">Interior Design</option>
                    <option value="Commercial Development">Commercial Development</option>
                    <option value="Full Renovation">Full Renovation</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-mono tracking-widest text-stone-500 uppercase mb-2">
                    Estimated Budget
                  </label>
                  <select 
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className="w-full bg-transparent border-b border-stone-400 py-2 text-sm text-stone-900 focus:outline-none focus:border-stone-900 transition-colors cursor-pointer"
                  >
                    <option value="50k - 150k">50k - 150k</option>
                    <option value="150k - 300k">150k - 300k</option>
                    <option value="300k - 600k">300k - 600k</option>
                    <option value="600k+">600k+</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-mono tracking-widest text-stone-500 uppercase mb-2">
                  Project Scope & Details *
                </label>
                <textarea 
                  name="message" 
                  rows="4" 
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your plot location, timeline, and architectural vision..."
                  className="w-full bg-transparent border-b border-stone-400 py-2 text-sm text-stone-900 focus:outline-none focus:border-stone-900 transition-colors resize-none"
                />
              </div>

              {/* Submit Button */}
              <div className="pt-4 flex justify-end">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-8 py-3 bg-[#181C19] text-white text-xs uppercase tracking-widest font-medium hover:bg-stone-800 transition-colors disabled:opacity-50 cursor-pointer"
                >
                  {isSubmitting ? 'Transmitting...' : 'Submit Inquiry'}
                </button>
              </div>

            </form>
          </div>
        ) : (
          /* Success Screen */
          <div className="text-center py-12 space-y-4">
            <div className="w-12 h-12 bg-emerald-800 text-white rounded-full flex items-center justify-center mx-auto text-lg">
              ✓
            </div>
            <h3 className="text-2xl font-serif text-stone-900">Inquiry Received</h3>
            <p className="text-xs text-stone-600 max-w-sm mx-auto font-light leading-relaxed">
              Thank you for reaching out to Velcron Design. Our studio directors will review your scope and contact you within 24 business hours.
            </p>
            <div className="pt-6">
              <button
                onClick={() => {
                  setIsSubmitted(false);
                  onClose();
                }}
                className="px-6 py-2 border border-stone-900 text-stone-900 text-xs uppercase tracking-widest hover:bg-stone-900 hover:text-white transition-colors"
              >
                Close Window
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
