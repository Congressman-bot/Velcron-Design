import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SEO from '../components/SEO.jsx';

const SERVICES_DATA = [
  {
    id: '01',
    title: 'Interior Design',
    description:
      'Thoughtful interiors composed around the way you live. We shape atmosphere through space planning, materiality, light, and considered detail.',
    image:
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=1000',
    deliverables: [
      'SPATIAL PLANNING',
      'CUSTOM FURNITURE & JOINERY',
      'MATERIAL & LIGHTING CURATION',
    ],
  },
  {
    id: '02',
    title: 'Architecture',
    description:
      'Enduring structures rooted in site, climate, and proportion. From initial feasibility to structural detailing, we craft residences and spaces with quiet permanence.',
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1000',
    deliverables: [
      'CONCEPT & FEASIBILITY STUDIES',
      'ARCHITECTURAL DESIGN & PERMITTING',
      'CONSTRUCTION ADMINISTRATION',
    ],
  },
  {
    id: '03',
    title: 'Creative Direction',
    description:
      'Cohesive visual storytelling across spatial, tactile, and brand touchpoints. We align objects, art curation, and architectural identity into a unified sensory narrative.',
    image:
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1000',
    deliverables: [
      'ART & OBJECT CURATION',
      'SPATIAL BRANDING & SIGNAGE',
      'EDITORIAL STYLING & EXHIBITIONS',
    ],
  },
];

const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Discover',
    description:
      'We listen, research, and define the ambitions that will guide every decision.',
  },
  {
    number: '02',
    title: 'Imagine',
    description:
      'Ideas take shape through plans, material studies, and an evolving design narrative.',
  },
  {
    number: '03',
    title: 'Develop',
    description:
      'We resolve each detail and coordinate a seamless path toward realization.',
  },
  {
    number: '04',
    title: 'Realize',
    description:
      'From site to final styling, we protect the vision through to completion.',
  },
];

export default function ServicesPage({ onOpenModal }) {
  // Default '01' (Interior Design) open to match your design screenshot
  const [openServiceId, setOpenServiceId] = useState('01');

  const toggleService = (id) => {
    setOpenServiceId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="w-full bg-[#F7F5F0] text-[#1C231E] font-sans selection:bg-[#B36F48] selection:text-white">
      
      {/* =========================================================
          1. HERO SECTION ("One vision, considered in full.")
      ========================================================= */}
      <section className="pt-36 pb-20 sm:pt-44 sm:pb-28 px-6 sm:px-12 lg:px-20 border-b border-stone-300/80">
        <div className="max-w-7xl mx-auto">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-[10px] sm:text-xs font-mono tracking-[0.25em] text-stone-600 uppercase block mb-8"
          >
            OUR SERVICES
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="font-serif text-5xl sm:text-7xl lg:text-[5.5rem] leading-[1.05] tracking-tight font-normal"
          >
            <span className="block text-[#1C231E]">One vision,</span>
            <span className="block italic text-[#B36F48] font-light mt-1">
              considered in full.
            </span>
          </motion.h1>

          {/* Right-Aligned Lead Paragraph */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="mt-16 sm:mt-24 grid grid-cols-1 md:grid-cols-12"
          >
            <div className="md:col-start-7 md:col-span-5">
              <p className="text-sm sm:text-base text-stone-600 font-light leading-relaxed">
                From architecture to the final object, our integrated approach brings clarity and continuity to every decision.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* =========================================================
          2. EXPANDABLE SERVICES ACCORDION (01, 02, 03)
      ========================================================= */}
      <section className="w-full">
        {SERVICES_DATA.map((service) => {
          const isOpen = openServiceId === service.id;

          return (
            <div
              key={service.id}
              className="border-b border-stone-300/80 transition-colors duration-300"
            >
              <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-20">
                {/* Accordion Header Button */}
                <button
                  onClick={() => toggleService(service.id)}
                  aria-expanded={isOpen}
                  className="w-full py-10 sm:py-14 flex items-center justify-between text-left group focus:outline-none cursor-pointer"
                >
                  <div className="flex items-baseline gap-8 sm:gap-16">
                    <span className="text-xs font-serif italic text-[#B36F48] w-6">
                      {service.id}
                    </span>
                    <h2 className="font-serif text-3xl sm:text-5xl lg:text-[3.5rem] font-normal text-[#1C231E] group-hover:text-[#B36F48] transition-colors duration-300">
                      {service.title}
                    </h2>
                  </div>

                  {/* Plus / Minus Indicator */}
                  <span className="text-xl sm:text-2xl font-light text-stone-500 group-hover:text-[#1C231E] transition-colors pl-4">
                    {isOpen ? '−' : '+'}
                  </span>
                </button>

                {/* Accordion Collapsible Body */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
                      className="overflow-hidden"
                    >
                      <div className="pb-16 sm:pb-24 pt-2 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                        
                        {/* Left Column: Editorial Image */}
                        <div className="lg:col-start-2 lg:col-span-6">
                          <div className="w-full aspect-[4/4.3] overflow-hidden bg-stone-200">
                            <img
                              src={service.image}
                              alt={service.title}
                              loading='lazy'
                              decoding='async'
                              className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-1000"
                            />
                          </div>
                        </div>

                        {/* Right Column: Description, Deliverables List & CTA */}
                        <div className="lg:col-start-9 lg:col-span-4 flex flex-col justify-between h-full pt-2 lg:pt-12">
                          <div>
                            <p className="text-sm sm:text-[15px] text-stone-600 font-light leading-relaxed mb-12">
                              {service.description}
                            </p>

                            {/* Sub-deliverables */}
                            <ul className="divide-y divide-stone-300/80 border-b border-stone-300/80">
                              {service.deliverables.map((item, index) => (
                                <li
                                  key={index}
                                  className="py-4 text-[10px] sm:text-[11px] font-mono tracking-[0.2em] text-stone-700 uppercase"
                                >
                                  {item}
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Start a Conversation CTA */}
                          <div className="mt-14">
                            <button
                              onClick={onOpenModal}
                              className="group inline-flex items-center justify-between w-full max-w-[230px] pb-3 border-b border-[#1C231E] text-[11px] font-mono tracking-[0.2em] uppercase text-[#1C231E] hover:text-[#B36F48] hover:border-[#B36F48] transition-colors cursor-pointer"
                            >
                              <span>START A CONVERSATION</span>
                              <span className="transform group-hover:translate-x-1.5 transition-transform duration-300">
                                →
                              </span>
                            </button>
                          </div>
                        </div>

                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          );
        })}
      </section>

      {/* =========================================================
          3. HOW WE WORK ("04 — A process built around you.")
      ========================================================= */}
      <section className="py-24 sm:py-32 px-6 sm:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Label */}
            <div className="lg:col-span-4 flex items-baseline gap-4 pt-2">
              <span className="text-xs font-serif italic text-[#B36F48]">
                04
              </span>
              <span className="text-[10px] sm:text-xs font-mono tracking-[0.25em] text-stone-600 uppercase">
                HOW WE WORK
              </span>
            </div>

            {/* Right Heading + 2x2 Bordered Matrix */}
            <div className="lg:col-span-8">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.7 }}
                className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-normal text-[#1C231E] leading-tight mb-14 sm:mb-20"
              >
                A process built around you.
              </motion.h2>

              {/* 2x2 Hairline Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-l border-stone-300/90">
                {PROCESS_STEPS.map((step, idx) => (
                  <motion.div
                    key={step.number}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.6, delay: idx * 0.1 }}
                    className="p-8 sm:p-12 border-r border-b border-stone-300/90 flex flex-col justify-between min-h-[250px] sm:min-h-[290px] hover:bg-stone-200/30 transition-colors duration-300"
                  >
                    <span className="text-xs font-serif italic text-[#B36F48] block mb-10">
                      {step.number}
                    </span>

                    <div>
                      <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[#1C231E] mb-3">
                        {step.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-stone-600 font-light leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* =========================================================
          4. TERRACOTTA CTA BANNER ("Have a space in mind?")
      ========================================================= */}
      <section className="w-full bg-[#A66844] text-[#F7F5F0] py-24 sm:py-32 px-6 sm:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
          
          {/* Left Eyebrow */}
          <div className="md:col-span-4">
            <span className="text-[10px] sm:text-xs font-mono tracking-[0.25em] uppercase text-[#F7F5F0]/80">
              BEGIN A CONVERSATION
            </span>
          </div>

          {/* Center Display Headline */}
          <div className="md:col-span-5">
            <h2 className="font-serif text-4xl sm:text-6xl font-normal leading-[1.08] tracking-tight">
              Have a space in
              <br />
              mind?
            </h2>
          </div>

          {/* Right Action Link */}
          <div className="md:col-span-3 md:flex md:justify-end">
            <button
              onClick={onOpenModal}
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
        title="Architectural & Interior Design Services in Kenya | Velcron Design"
        description="Explore our comprehensive services across residential architecture, luxury interior design, joinery curation, and creative direction in Nairobi and East Africa."
        path="/services"
      />
    </div>
  );
}
