import React from 'react';
import { motion } from 'framer-motion';
import SEO from '../components/SEO.jsx';

const GUIDING_PRINCIPLES = [
  {
    number: '01',
    title: 'Curiosity',
    description:
      'Every project begins by listening—without assumptions and with genuine interest.',
  },
  {
    number: '02',
    title: 'Restraint',
    description:
      'We edit carefully so that material, light, and proportion can speak clearly.',
  },
  {
    number: '03',
    title: 'Longevity',
    description:
      'We design beyond trends, choosing ideas and objects that age with grace.',
  },
  {
    number: '04',
    title: 'Collaboration',
    description:
      'The strongest work emerges from an open exchange with clients and makers.',
  },
];

export default function StudioPage({ onOpenModal }) {
  const handleOpenInquiry = () => {
    if (typeof onOpenModal === 'function') {
      onOpenModal();
    }
  };

  return (
    <div className="w-full bg-[#F7F5F0] text-[#1C231E] font-sans selection:bg-[#B36F48] selection:text-white">
      
      {/* =========================================================
          1. HERO SECTION ("Designing for the life within.")
      ========================================================= */}
      <section className="pt-36 pb-24 sm:pt-44 sm:pb-32 px-6 sm:px-12 lg:px-20 border-b border-stone-300/80">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* Left Column: Eyebrow & Display Headline */}
            <div className="lg:col-span-6 lg:pt-16">
              <motion.span
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-[10px] sm:text-xs font-mono tracking-[0.25em] text-stone-600 uppercase block mb-8"
              >
                THE STUDIO &nbsp;·&nbsp; NAIROBI, KENYA
              </motion.span>

              <motion.h1
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1, ease: [0.21, 0.47, 0.32, 0.98] }}
                className="font-serif text-5xl sm:text-7xl lg:text-[5.2rem] leading-[1.03] tracking-tight font-normal"
              >
                <span className="block text-[#1C231E]">Designing for</span>
                <span className="block italic text-[#B36F48] font-light mt-1">
                  the life within.
                </span>
              </motion.h1>
            </div>

            {/* Right Column: Architectural Model Image + Lead Statement */}
            <div className="lg:col-span-6 flex flex-col">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.2, ease: [0.21, 0.47, 0.32, 0.98] }}
                className="w-full aspect-[4/4.6] overflow-hidden bg-stone-200 mb-14 sm:mb-20"
              >
                <img
                  src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=1000"
                  alt="Minimalist Architectural Scale Model"
                  loading='lazy'
                  decoding='async'
                  className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-1000 ease-out"
                />
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.8 }}
                className="font-serif text-2xl sm:text-3xl font-normal text-[#1C231E] leading-[1.38] max-w-md"
              >
                We are an interior design and architecture studio creating spaces with clarity, character, and a lasting sense of belonging.
              </motion.p>
            </div>

          </div>
        </div>
      </section>

      {/* =========================================================
          2. SECTION 01: OUR BELIEF ("Good design is not a style.")
      ========================================================= */}
      <section className="py-24 sm:py-36 px-6 sm:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            
            {/* Left Section Marker */}
            <div className="lg:col-span-3 flex items-baseline gap-4 pt-3">
              <span className="text-xs font-serif italic text-[#B36F48]">
                01
              </span>
              <span className="text-[10px] sm:text-xs font-mono tracking-[0.25em] text-stone-600 uppercase">
                OUR BELIEF
              </span>
            </div>

            {/* Right Editorial Headline & Two-Column Narrative */}
            <div className="lg:col-span-9">
              <motion.h2
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}
                className="font-serif text-4xl sm:text-6xl lg:text-[4.25rem] font-normal text-[#1C231E] leading-[1.08] tracking-tight mb-16 sm:mb-20"
              >
                Good design is not a style.
                <br />
                It is a way of{' '}
                <span className="italic text-[#B36F48] font-light">
                  paying attention.
                </span>
              </motion.h2>

              {/* Two-Column Body Paragraphs (Indented on Desktop) */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.8, delay: 0.15 }}
                className="grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-12"
              >
                <div className="md:col-start-3 md:col-span-5">
                  <p className="text-xs sm:text-sm text-stone-600 font-light leading-relaxed">
                    We look closely at how a place feels, how the light changes, and how people move through a day. This attention lets us create spaces that feel inevitable rather than imposed.
                  </p>
                </div>

                <div className="md:col-span-5">
                  <p className="text-xs sm:text-sm text-stone-600 font-light leading-relaxed">
                    Our work is warm, rigorous, and quietly expressive. We favor natural materials, honest construction, and details that reveal themselves slowly over time.
                  </p>
                </div>
              </motion.div>
            </div>

          </div>
        </div>
      </section>

      {/* =========================================================
          3. WARM TAUPE EDITORIAL BAND (Material Study 04 & Quote)
      ========================================================= */}
      <section className="w-full bg-[#DDD5C7] text-[#1C231E] py-24 sm:py-36 px-6 sm:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto">
          
          {/* Asymmetric Dual-Image Spread */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* Left Large Material Flat-Lay Image */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-7"
            >
              <div className="w-full aspect-[4/4.3] overflow-hidden bg-stone-300">
                <img
                  src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1100"
                  alt="Tactile Material Samples and Architectural Stone"
                  loading='lazy'
                  decoding='async'
                  className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-1000 ease-out"
                />
              </div>
            </motion.div>

            {/* Right Offset Archway Image + Caption */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="lg:col-span-5 lg:mt-40 flex flex-col"
            >
              <span className="text-[10px] font-mono tracking-[0.25em] text-stone-700 uppercase block mb-4">
                MATERIAL STUDY 04
              </span>

              <div className="w-full aspect-[4/4.5] overflow-hidden bg-stone-300">
                <img
                  src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=900"
                  alt="Plaster Archway Interior Study"
                  loading='lazy'
                  decoding='async'
                  className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-1000 ease-out"
                />
              </div>
            </motion.div>

          </div>

          {/* Right-Aligned Editorial Pull Quote */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.8 }}
            className="mt-24 sm:mt-32 grid grid-cols-1 lg:grid-cols-12"
          >
            <div className="lg:col-start-5 lg:col-span-8">
              <blockquote className="font-serif italic text-3xl sm:text-5xl lg:text-[3.25rem] text-[#6F5744] font-light leading-[1.18] tracking-tight">
                “We create the framework. Life brings the final layer.”
              </blockquote>
            </div>
          </motion.div>

        </div>
      </section>

      {/* =========================================================
          4. SECTION 02: WHAT GUIDES US (Numbered Principles List)
      ========================================================= */}
      <section className="py-24 sm:py-36 px-6 sm:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Section Marker */}
            <div className="lg:col-span-3 flex items-baseline gap-4 pt-2">
              <span className="text-xs font-serif italic text-[#B36F48]">
                02
              </span>
              <span className="text-[10px] sm:text-xs font-mono tracking-[0.25em] text-stone-600 uppercase">
                WHAT GUIDES US
              </span>
            </div>

            {/* Right Hairline-Separated Principles */}
            <div className="lg:col-span-9 border-t border-stone-300/90">
              {GUIDING_PRINCIPLES.map((item, idx) => (
                <motion.div
                  key={item.number}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className="py-10 sm:py-12 border-b border-stone-300/90 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline group"
                >
                  {/* Number + Principle Title */}
                  <div className="md:col-span-7 flex items-baseline gap-8 sm:gap-12">
                    <span className="text-xs font-serif italic text-[#B36F48] w-6 shrink-0">
                      {item.number}
                    </span>
                    <h3 className="font-serif text-3xl sm:text-4xl font-normal text-[#1C231E] group-hover:text-[#B36F48] transition-colors duration-300">
                      {item.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <div className="md:col-span-5 pl-14 md:pl-0">
                    <p className="text-xs sm:text-sm text-stone-600 font-light leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* =========================================================
          5. DARK OLIVE PRACTICE STATEMENT ("One studio. Many perspectives.")
      ========================================================= */}
      <section className="w-full bg-[#242B23] text-[#F7F5F0] py-28 sm:py-40 px-6 sm:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
            
            {/* Left Eyebrow & Stacked Serif Display */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-6"
            >
              <span className="text-[10px] sm:text-xs font-mono tracking-[0.25em] text-stone-400 uppercase block mb-8">
                A SMALL, DEDICATED PRACTICE
              </span>

              <h2 className="font-serif text-5xl sm:text-6xl lg:text-[4.5rem] font-normal leading-[1.06] tracking-tight text-[#F7F5F0]">
                One studio.
                <br />
                Many
                <br />
                perspectives.
              </h2>
            </motion.div>

            {/* Right Practice Paragraph */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="lg:col-start-8 lg:col-span-5 pb-2"
            >
              <p className="text-xs sm:text-sm text-stone-300 font-light leading-relaxed max-w-md">
                Velcron brings together interior designers, architects, and creative thinkers around a shared commitment to thoughtful work. Our size keeps every project personal and every conversation direct.
              </p>
            </motion.div>

          </div>
        </div>
      </section>

      {/* =========================================================
          6. TERRACOTTA CTA BANNER ("Have a space in mind?")
      ========================================================= */}
      <section className="w-full bg-[#A66844] text-[#F7F5F0] py-24 sm:py-32 px-6 sm:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
          
          <div className="md:col-span-4">
            <span className="text-[10px] sm:text-xs font-mono tracking-[0.25em] uppercase text-[#F7F5F0]/80">
              BEGIN A CONVERSATION
            </span>
          </div>

          <div className="md:col-span-5">
            <h2 className="font-serif text-4xl sm:text-6xl font-normal leading-[1.08] tracking-tight">
              Have a space in
              <br />
              mind?
            </h2>
          </div>

          <div className="md:col-span-3 md:flex md:justify-end">
            <button
              onClick={handleOpenInquiry}
              className="group inline-flex items-center justify-between w-full max-w-[200px] pb-3 border-b border-[#F7F5F0]/70 text-[11px] font-mono tracking-[0.2em] uppercase text-[#F7F5F0] hover:border-white transition-colors cursor-pointer"
            >
              <span>TELL US ABOUT IT</span>
              <span className="transform group-hover:translate-x-1.5 transition-transform duration-300">
                →
              </span>
            </button>
          </div>

        </div>
      </section>
      <SEO 
        title="The Studio | Velcron Design — Nairobi Architects & Designers"
        description="Discover Velcron Design. A dedicated Nairobi-based practice of architects, interior designers, and creative thinkers crafting thoughtful environments across Kenya."
        path='/studio'
      />
    </div>
  );
}
