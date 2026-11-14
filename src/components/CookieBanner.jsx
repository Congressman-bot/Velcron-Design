import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function CookieBanner() {
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    const savedConsent = localStorage.getItem('cookieConsent');
    if (!savedConsent) {
      // Slight delay so it doesn't compete with initial hero animations
      const timer = setTimeout(() => setShowBanner(true), 1200);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem(
      'cookieConsent',
      JSON.stringify({
        necessary: true,
        analytics: true,
        timestamp: new Date().toISOString(),
      })
    );
    setShowBanner(false);
    
    // Optional: Trigger your analytics initialization here (e.g., Google Analytics / Plausible)
    // initAnalytics();
  };

  const handleDecline = () => {
    localStorage.setItem(
      'cookieConsent',
      JSON.stringify({
        necessary: true,
        analytics: false,
        timestamp: new Date().toISOString(),
      })
    );
    setShowBanner(false);
  };

  return (
    <AnimatePresence>
      {showBanner && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.5, ease: [0.21, 0.47, 0.32, 0.98] }}
          role="region"
          aria-label="Cookie consent"
          className="fixed bottom-6 left-6 right-6 sm:right-auto sm:max-w-md z-40 bg-[#181C19] text-[#F7F5F0] border border-stone-700/80 p-6 sm:p-7 shadow-2xl font-sans"
        >
          <span className="text-[10px] font-mono tracking-[0.25em] text-[#B36F48] uppercase block mb-2.5">
            PRIVACY & COOKIES
          </span>

          <p className="text-xs text-stone-300 font-light leading-relaxed mb-6">
            We use essential cookies to ensure smooth site performance and optional analytics to understand how visitors explore our work.
          </p>

          <div className="flex items-center justify-between gap-4 pt-4 border-t border-stone-800">
            <button
              onClick={handleDecline}
              className="text-[10px] font-mono tracking-[0.2em] uppercase text-stone-400 hover:text-white transition-colors cursor-pointer"
            >
              ESSENTIAL ONLY
            </button>

            <button
              onClick={handleAccept}
              className="px-5 py-2.5 bg-[#F7F5F0] text-[#181C19] hover:bg-[#A66844] hover:text-white text-[10px] font-mono tracking-[0.2em] uppercase transition-colors duration-300 cursor-pointer"
            >
              ACCEPT ALL
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
