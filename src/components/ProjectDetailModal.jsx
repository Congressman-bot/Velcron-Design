import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export default function ProjectDetailModal({ project, onClose, onInquire }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Reset to first slide whenever a new project is opened
  useEffect(() => {
    setCurrentIndex(0);
  }, [project]);

  // Support Escape, Left, and Right keyboard navigation
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, currentIndex]);

  if (!project) return null;

  // Fallback to single image array if gallery isn't populated
  const slides = project.gallery && project.gallery.length > 0 
    ? project.gallery 
    : [project.image];

  const handleNext = (e) => {
    if (e) e.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  };

  const handlePrev = (e) => {
    if (e) e.stopPropagation();
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 lg:p-14 font-sans">
        
        {/* Dark Dimmed Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#141715]/90 backdrop-blur-xs cursor-pointer"
        />

        {/* Floating Close Button (Top-Right of Viewport) */}
        <button
          onClick={onClose}
          aria-label="Close project details"
          className="fixed top-6 right-6 sm:top-8 sm:right-10 z-50 text-white/80 hover:text-white p-2 transition-colors cursor-pointer focus:outline-none bg-black/30 backdrop-blur-xs rounded-full w-10 h-10 flex items-center justify-center"
        >
          <X className="w-6 h-6 stroke-[1.5]" />
        </button>

        {/* Main Split Editorial Modal Container */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.98 }}
          transition={{ duration: 0.45, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="relative z-10 w-full max-w-6xl bg-[#F7F5F0] text-[#1C231E] shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 max-h-[90vh]"
        >
          
          {/* =====================================================
              LEFT COLUMN: MULTI-PHOTO SLIDER (8 Columns on Desktop)
          ===================================================== */}
          <div className="lg:col-span-8 relative bg-stone-200 h-[42vh] sm:h-[55vh] lg:h-[640px] overflow-hidden group select-none">
            <AnimatePresence mode="wait">
              <motion.img
                key={currentIndex}
                src={slides[currentIndex]}
                alt={`${project.title} — View ${currentIndex + 1}`}
                initial={{ opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className="w-full h-full object-cover object-center"
                loading='lazy'
                decoding='async'
              />
            </AnimatePresence>

            {/* Slider Controls (Only shown when multiple photos exist) */}
            {slides.length > 1 && (
              <>
                {/* Left / Right Navigation Arrows */}
                <button
                  onClick={handlePrev}
                  aria-label="Previous image"
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-[#1C231E]/60 hover:bg-[#1C231E] text-white flex items-center justify-center backdrop-blur-xs opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-all duration-300 cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5 stroke-[1.5]" />
                </button>

                <button
                  onClick={handleNext}
                  aria-label="Next image"
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-[#1C231E]/60 hover:bg-[#1C231E] text-white flex items-center justify-center backdrop-blur-xs opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-all duration-300 cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5 stroke-[1.5]" />
                </button>

                {/* Bottom Slide Counter & Dot Indicators */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between pointer-events-none">
                  <span className="text-[10px] font-mono tracking-[0.25em] text-white bg-black/50 backdrop-blur-xs px-3 py-1.5 uppercase">
                    {String(currentIndex + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
                  </span>

                  <div className="flex items-center gap-2 pointer-events-auto bg-black/40 backdrop-blur-xs px-3 py-2">
                    {slides.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => setCurrentIndex(idx)}
                        aria-label={`Go to slide ${idx + 1}`}
                        className={`h-1.5 transition-all duration-300 cursor-pointer ${
                          idx === currentIndex 
                            ? 'w-5 bg-white' 
                            : 'w-1.5 bg-white/50 hover:bg-white/80'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>

          {/* =====================================================
              RIGHT COLUMN: EDITORIAL PROJECT DETAILS (4 Columns)
          ===================================================== */}
          <div className="lg:col-span-4 p-8 sm:p-12 lg:p-14 flex flex-col justify-between overflow-y-auto bg-[#F7F5F0]">
            <div className="my-auto py-2">
              {/* Category & Year Eyebrow */}
              <span className="text-[10px] font-mono tracking-[0.25em] text-stone-600 uppercase block mb-5">
                {project.category} &nbsp;·&nbsp; {project.year}
              </span>

              {/* Project Serif Headline */}
              <h2 className="font-serif text-4xl sm:text-5xl font-normal text-[#1C231E] tracking-tight leading-[1.08] mb-6">
                {project.title}
              </h2>

              {/* Editorial Summary Description */}
              <p className="text-xs sm:text-sm text-stone-600 font-light leading-relaxed mb-8">
                {project.description}
              </p>

              {/* Location Tag */}
              <span className="text-[10px] font-mono tracking-[0.25em] text-stone-600 uppercase block">
                {project.location}
              </span>
            </div>

            {/* Optional Direct Inquiry Trigger at Bottom */}
            {onInquire && (
              <div className="pt-8 mt-6 border-t border-stone-300/80">
                <button
                  onClick={() => {
                    onClose();
                    onInquire();
                  }}
                  className="group inline-flex items-center justify-between w-full text-[10px] font-mono tracking-[0.2em] uppercase text-[#1C231E] hover:text-[#B36F48] transition-colors cursor-pointer"
                >
                  <span>INQUIRE ABOUT A SIMILAR PROJECT</span>
                  <span className="transform group-hover:translate-x-1 transition-transform duration-300">
                    →
                  </span>
                </button>
              </div>
            )}
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
}