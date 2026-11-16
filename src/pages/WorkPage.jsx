import React, { useState } from 'react';
import { motion } from 'framer-motion';
import ProjectDetailModal from '../components/ProjectDetailModal.jsx';
import SEO from '../components/Seo.jsx';

const PROJECTS_DATA = [
  {
    id: 'casa-arco',
    title: 'Casa Arco',
    location: 'KILIMANI, NAIROBI',
    category: 'RESIDENTIAL',
    year: '2025',
    description:
      'A sunlit limestone residence anchored around a central courtyard, pairing warm cedar millwork with monolithic plaster arches.',
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80&w=1200',
    ],
  },
  {
    id: 'no-17',
    title: 'No. 17',
    location: 'JUJA, KIAMBU',
    category: 'INTERIOR',
    year: '2024',
    description:
      'An expressive urban home balancing vintage character with tactile, contemporary interventions.',
    image:
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=1200',
    ],
  },
  {
    id: 'aster-house',
    title: 'Aster House',
    location: 'KISUMU, KISUMU',
    category: 'ARCHITECTURE',
    year: '2025',
    description:
      'Board-formed concrete and weathered teak frame uninterrupted views of the Pacific horizon while sheltering an intimate garden pavilion.',
    image:
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=1200',
    ],
  },
  {
    id: 'onda',
    title: 'Onda',
    location: 'EASTLANDS, NAIROBI',
    category: 'HOSPITALITY',
    year: '2024',
    description:
      'An intimate dining room and listening lounge crafted from hand-troweled clay, smoked oak, and custom bronze lighting.',
    image:
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1200',
    ],
  },
  {
    id: 'mercer-loft',
    title: 'Mercer Loft',
    location: 'NAKURU, NAKURU',
    category: 'INTERIOR',
    year: '2024',
    description:
      'A cast-iron SoHo loft softened through raw linen partitions, travertine plinths, and bespoke European oak joinery.',
    image:
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=1200',
    ],
  },
  {
    id: 'clay-house',
    title: 'Clay House',
    location: 'KIKUYU, KIAMBU',
    category: 'ARCHITECTURE',
    year: '2023',
    description:
      'Earthen adobe walls and deep recessed apertures regulate desert light and temperature across a quiet high-desert compound.',
    image:
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200',
    ],
  },
];

export default function WorkPage({ onOpenModal }) {
  const [activeFilter, setActiveFilter] = useState('ALL');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = activeFilter === 'ALL'
    ? PROJECTS_DATA
    : PROJECTS_DATA.filter(project => project.category.toUpperCase() === activeFilter);

  return (
    <div className="w-full bg-[#F7F5F0] text-[#1C231E] font-sans selection:bg-[#B36F48] selection:text-white">
      
      {/* =========================================================
          1. HERO SECTION & CATEGORY FILTERS
      ========================================================= */}
      <section className="pt-36 pb-16 sm:pt-44 sm:pb-20 px-6 sm:px-12 lg:px-20 border-b border-stone-300/80">
        <div className="max-w-7xl mx-auto">
          
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-[10px] sm:text-xs font-mono tracking-[0.25em] text-stone-600 uppercase block mb-8"
          >
            SELECTED WORK · 2023–2025
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="font-serif text-5xl sm:text-7xl lg:text-[5.5rem] leading-[1.05] tracking-tight font-normal mb-16"
          >
            <span className="block text-[#1C231E]">Spaces with</span>
            <span className="block italic text-[#B36F48] font-light mt-1">
              a story to tell.
            </span>
          </motion.h1>

          {/* Filter Bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex items-center gap-8 sm:gap-12 pt-6 text-xs font-mono tracking-[0.2em] uppercase text-stone-500 overflow-x-auto whitespace-nowrap"
          >
            {['ALL', 'INTERIOR', 'ARCHITECTURE', 'HOSPITALITY'].map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`pb-1 transition-colors relative cursor-pointer ${
                  activeFilter === filter 
                    ? 'text-[#1C231E] border-b border-[#1C231E]' 
                    : 'hover:text-[#1C231E]'
                }`}
              >
                {filter}
              </button>
            ))}
          </motion.div>

        </div>
      </section>

      {/* =========================================================
          2. ASYMMETRIC STAGGERED PROJECT GRID
      ========================================================= */}
      <section className="py-24 sm:py-32 px-6 sm:px-12 lg:px-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 lg:gap-x-20 gap-y-24">
            
            {filteredProjects.map((project, index) => {
              // Create an asymmetric staggered top margin for every even item on desktop
              const isEven = index % 2 !== 0;
              
              return (
                <motion.div
                  key={project.id}
                  onClick={() => setSelectedProject(project)}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.8, delay: (index % 2) * 0.15 }}
                  className={`flex flex-col group ${isEven ? 'md:mt-24' : ''}`}
                >
                  {/* Image Container with Hover Zoom & View Overlay */}
                  <div className="w-full aspect-[4/4.5] overflow-hidden bg-stone-200 relative cursor-pointer">
                    <img
                      src={project.image}
                      alt={project.title}
                      loading='lazy'
                      decoding='async'
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-1000 ease-out"
                    />
                    
                    {/* Hover Link Overlay */}
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <span className="px-5 py-2.5 bg-[#1C231E] text-white text-[10px] font-mono tracking-widest uppercase rounded-sm transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                        View Project ↗
                      </span>
                    </div>
                  </div>

                  {/* Project Meta Information */}
                  <div className="mt-6 flex items-start justify-between">
                    <div>
                      <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[#1C231E] group-hover:text-[#B36F48] transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-xs font-light text-stone-600 mt-1 uppercase tracking-wider">
                        {project.location}
                      </p>
                    </div>

                    <div className="text-right">
                      <span className="text-[10px] font-mono tracking-[0.2em] text-stone-500 uppercase block">
                        {project.category} · {project.year}
                      </span>
                    </div>
                  </div>

                </motion.div>
              );
            })}

          </div>
        </div>
      </section>

      {/* =========================================================
          3. TERRACOTTA CTA BANNER ("Have a space in mind?")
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
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onInquire={onOpenModal}
      />
      <SEO
        title="Selected Work | Velcron Design — Architecture & Interiors"
        description="Explore residential, interior, and hospitality architecture projects by Velcron Design from 2023 to 2025."
        path="/work"
      />
    </div>
  );
}
