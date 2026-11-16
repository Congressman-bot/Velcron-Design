import React, { useState } from 'react';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import RevealOnScroll from '../components/RevealOnScroll.jsx';
import ProjectDetailModal from '../components/ProjectDetailModal.jsx';
import SEO from '../components/Seo.jsx';


export default function LandingPage({ onOpenModal }) {
  const [activeService, setActiveService] = useState(0);
  const [activeFilter, setActiveFilter] = useState('ALL');
  const [selectedProject, setSelectedProject] = useState(null);

  const services = [
    {
      id: '01',
      title: 'Interior Design',
      description: 'Thoughtful interiors composed around the way you live. We shape atmosphere through space planning, materiality, light, and considered detail.',
      features: ['SPATIAL PLANNING', 'CUSTOM FURNITURE & JOINERY', 'MATERIAL & LIGHTING CURATION'],
      image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1200',
    },
    {
      id: '02',
      title: 'Architecture',
      description: 'Architectural form driven by context, function, and enduring beauty. From initial concepts to structural realization.',
      features: ['CONCEPTUAL ARCHITECTURE', 'BUILDING PERMITS & PLANNING', 'FACADE & STRUCTURAL DESIGN'],
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200',
    },
    {
      id: '03',
      title: 'Creative Direction',
      description: 'Guiding the cohesive visual identity and tactile feel across holistic branding, interior spaces, and lifestyle curation.',
      features: ['BRAND & VISUAL IDENTITY', 'ART SELECTION & STYLING', 'DESIGN CONSULTANCY'],
      image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=1200',
    },
  ];

  const steps = ['LISTEN', 'IMAGINE', 'REFINE', 'REALIZE'];

  const PROJECTS_DATA = [
  {
    id: 'casa-arco',
    title: 'Casa Arco',
    location: 'AUSTIN, TEXAS',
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
    location: 'BROOKLYN, NEW YORK',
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
    location: 'MALIBU, CALIFORNIA',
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
    location: 'LOS ANGELES, CALIFORNIA',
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
    location: 'NEW YORK, NEW YORK',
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
    location: 'SANTA FE, NEW MEXICO',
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


  return (
    <>
      {/* 1. Hero Section */}
      <section className="relative w-full h-screen min-h-[700px] flex items-center justify-start overflow-hidden bg-stone-900">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=2000" 
            alt="Minimalist Living Room Interior"
            loading='eager'
            decoding='async' 
            className="w-full h-full object-cover object-center scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-stone-950/80 via-stone-950/40 to-transparent"></div>
        </div>
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 flex flex-col justify-between h-full py-16">
          <div className="w-full"></div>
          <RevealOnScroll direction='left' delay={0.4}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
              <div className="lg:col-span-8 flex flex-col gap-6">
                <span className="text-xs sm:text-sm font-light tracking-[0.25em] text-stone-300 uppercase font-sans">
                  Interior Design &middot; Architecture
                </span>
                <h1 className="text-4xl sm:text-6xl lg:text-7xl font-serif font-light text-stone-100 leading-[1.08] tracking-tight">
                  Spaces that feel <br />
                  <span className="italic font-normal">instinctively yours.</span>
                </h1>
                <p className="text-sm sm:text-base text-stone-300 font-light max-w-md leading-relaxed">
                  We create enduring environments shaped by people, place, and the poetry of everyday life.
                </p>
              </div>
              <div className="lg:col-span-4 flex justify-start lg:justify-end items-end">
                <a 
                  href="#work" 
                  aria-label="Explore project"
                  className="w-16 h-16 rounded-full border border-stone-400/50 flex items-center justify-center text-stone-200 hover:bg-stone-100 hover:text-stone-950 hover:border-transparent transition-all duration-300 group backdrop-blur-sm"
                >
                  <ArrowUpRight className="w-6 h-6 group-hover:translate-x-1 transition-transform duration-300" />
                </a>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* 2. Studio / Point of View Section */}
      <section id='studio' className="relative w-full min-h-screen bg-[#F7F5F0] flex flex-col justify-between px-6 sm:px-12 lg:px-20 py-12 font-sans overflow-hidden">
        <RevealOnScroll direction='left' delay={0.2}>
          <div className="flex items-center gap-3 w-full">
            <span className="text-xs font-mono text-stone-400 tracking-wider">01</span>
            <span className="text-xs font-medium tracking-[0.2em] text-stone-800 uppercase">
              Our Point of View
            </span>
          </div>
        </RevealOnScroll>
        <RevealOnScroll direction='left' delay={0.5}>
          <div className="my-auto max-w-5xl py-12">
            <h2 className="text-4xl sm:text-6xl lg:text-7xl font-serif font-normal text-stone-900 leading-[1.15] tracking-tight">
              We believe the best spaces <br />
              don't simply look beautiful—<br />
              <span className="italic text-[#A67C52] font-normal">
                they change how you feel.
              </span>
            </h2>
          </div>
        </RevealOnScroll>
        <RevealOnScroll direction='right' delay={0.7}>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end w-full pt-8">
            <div className="hidden md:block md:col-span-4 lg:col-span-6"></div>
            <div className="md:col-span-5 lg:col-span-4">
              <p className="text-xs sm:text-sm text-stone-600 font-light leading-relaxed">
                Velcron is an independent design studio creating refined, deeply personal spaces. 
                Our work sits at the intersection of architecture, interiors, and the art of living.
              </p>
            </div>
            <div className="md:col-span-3 lg:col-span-2 flex justify-start md:justify-end">
              <a href="#studio" className="group inline-flex flex-col gap-2 pb-1 text-xs font-medium tracking-widest text-stone-900 uppercase w-full max-w-[200px]">
                <div className="flex items-center justify-between">
                  <span>Discover Our Studio</span>
                  <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
                  </svg>
                </div>
                <div className="w-full h-[1px] bg-stone-300 relative overflow-hidden">
                  <div className="absolute inset-0 bg-stone-900 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300"></div>
                </div>
              </a>
            </div>
          </div>
        </RevealOnScroll>
      </section>

      {/* 3. Services Section */}
      <section id="services" className="w-full bg-[#273229] text-stone-200 py-20 px-6 sm:px-12 lg:px-20 font-sans overflow-hidden">
        <RevealOnScroll direction='down' delay={0.2}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
            <div className="lg:col-span-3 flex items-center gap-3 pt-2">
              <span className="text-xs font-mono text-stone-400">02</span>
              <span className="text-xs font-medium tracking-[0.25em] text-stone-300 uppercase">
                WHAT WE DO
              </span>
            </div>
            <div className="lg:col-span-9">
              <h2 className="text-4xl sm:text-6xl lg:text-7xl font-serif font-light text-stone-100 leading-[1.1] tracking-tight">
                From the first line <br />
                to the final object.
              </h2>
            </div>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-6 relative aspect-[4/5] w-full rounded-sm overflow-hidden bg-stone-900">
            <img
              src={services[activeService].image}
              alt={services[activeService].title}
              loading='lazy'
              decoding='async'
              className="w-full h-full object-cover transition-opacity duration-500"
            />
            <span className="absolute bottom-4 left-4 text-xs font-mono text-stone-300 bg-black/40 backdrop-blur-md px-2 py-1 rounded">
              {services[activeService].id}
            </span>
          </div>
          
          <div className="lg:col-span-6 flex flex-col justify-between h-full">
            <RevealOnScroll direction='right' delay={0.6}>
              <div className="divide-y divide-stone-600/40 border-t border-b border-stone-600/40">
                {services.map((service, index) => {
                  const isActive = activeService === index;
                  return (
                    <div key={service.id} className="py-6 transition-all duration-300">
                      <button
                        onClick={() => setActiveService(index)}
                        className="w-full flex items-baseline gap-6 text-left group focus:outline-none cursor-pointer"
                      >
                        <span className={`text-xs font-mono transition-colors duration-300 ${isActive ? 'text-stone-300' : 'text-stone-500'}`}>
                          {service.id}
                        </span>
                        <h3 className={`text-2xl sm:text-4xl font-serif tracking-tight transition-colors duration-300 ${isActive ? 'text-stone-100 font-normal' : 'text-stone-500 group-hover:text-stone-300 font-light'}`}>
                          {service.title}
                        </h3>
                      </button>

                      {isActive && (
                        <div className="mt-8 pl-10 pr-4 space-y-8 animate-fadeIn">
                          <p className="text-xs sm:text-sm text-stone-300 font-light leading-relaxed max-w-md">
                            {service.description}
                          </p>
                          <ul className="flex flex-col gap-2">
                            {service.features.map((feature, fIndex) => (
                              <li key={fIndex} className="text-[10px] sm:text-xs tracking-widest text-stone-300 font-medium flex items-center gap-2">
                                <span className="w-1 h-1 bg-stone-300 rounded-full"></span>
                                {feature}
                              </li>
                            ))}
                          </ul>
                          <div className="pt-4">
                            <button 
                              onClick={onOpenModal}
                              className="group inline-flex items-center gap-3 text-white text-xs uppercase tracking-widest font-medium cursor-pointer"
                            >
                              <span>DISCUSS YOUR PROJECT</span>
                              <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300" />
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* 4. Selected Work Section */}
      <section id='work' className="w-full bg-[#F7F5F0] text-stone-900 py-24 px-6 sm:px-12 lg:px-20 font-sans overflow-hidden">
        <RevealOnScroll direction='down' delay={0.2}>
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-20 gap-8">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono text-stone-400">03</span>
                <span className="text-xs font-medium tracking-[0.25em] text-stone-800 uppercase">
                  SELECTED WORK
                </span>
              </div>
              <h2 className="text-4xl sm:text-6xl lg:text-7xl font-serif font-light tracking-tight text-stone-900 leading-[1.08]">
                A collection of spaces <br />
                with a story to tell.
              </h2>
            </div>
            <div className="max-w-xs">
              <p className="text-xs sm:text-sm text-stone-500 font-light leading-relaxed">
                Residential and hospitality projects across the country.
              </p>
            </div>
          </div>
        </RevealOnScroll>
        
        <RevealOnScroll direction='up' delay={0.4}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            {PROJECTS_DATA.map((project, index) => (
              <div key={index} className={`flex flex-col group cursor-pointer ${project.offset}`}>
                <div className={`w-full ${project.aspect} overflow-hidden bg-stone-200 relative mb-4 rounded-sm`}>
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    loading='lazy'
                    decoding='async'
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span onClick={() => setSelectedProject(project)} className="flex justify-between text-white text-xs font-medium uppercase tracking-widest px-4 py-2 rounded-full transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                      View Project <ArrowUpRight className='w-4 h-4 ml-2' />
                    </span>
                  </div>
                </div>
                <div className="flex justify-between items-baseline pt-2">
                  <div>
                    <h3 className="text-2xl font-serif font-normal text-stone-900 tracking-tight">
                      {project.title}
                    </h3>
                    <span className="text-[11px] font-mono tracking-widest text-stone-400 uppercase mt-1 block">
                      {project.location}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-[11px] font-mono tracking-widest text-stone-400 uppercase">
                      {project.category} — {project.year}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </RevealOnScroll>
      </section>

      {/* 5. Process / Journal Section */}
      <section className="w-full min-h-screen bg-[#E3DAC9] text-stone-900 font-sans overflow-hidden">
        <RevealOnScroll direction='left' delay={0.4}>
          <div className="grid grid-cols-1 lg:grid-cols-12 min-h-screen">
            <div className="lg:col-span-6 relative w-full h-[50vh] lg:h-auto overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=1200"
                alt="Minimalist Living Room Interior"
                loading='lazy'
                decoding='async'
                className="w-full h-full object-cover object-center"
              />
            </div>
            <div className="lg:col-span-6 flex flex-col justify-between p-8 sm:p-12 lg:p-20 bg-[#E5DDD0]">
              <div>
                <span className="text-xs font-medium tracking-[0.25em] text-stone-700 uppercase">
                  OUR PROCESS
                </span>
              </div>
              <div className="my-auto py-12">
                <blockquote className="text-4xl sm:text-5xl lg:text-6xl font-serif font-light text-stone-900 leading-[1.12] tracking-tight">
                  “A meaningful home is not finished in a moment. It is revealed, layer by layer.”
                </blockquote>
              </div>
              <div className="space-y-8 pt-6">
                <div className="flex items-center justify-between gap-2 overflow-x-auto pb-2">
                  {steps.map((step, index) => (
                    <React.Fragment key={step}>
                      <span className="text-[10px] sm:text-xs font-mono font-medium tracking-widest text-stone-800 whitespace-nowrap">
                        {step}
                      </span>
                      {index < steps.length - 1 && (
                        <div className="flex-1 h-[1px] bg-stone-400 min-w-[20px] mx-2"></div>
                      )}
                    </React.Fragment>
                  ))}
                </div>
                <p className="text-xs sm:text-sm text-stone-600 font-light leading-relaxed max-w-md">
                  Our collaborative process is personal, transparent, and tailored to the ambitions of every project.
                </p>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </section>

      {/* 6. Terracotta Final CTA Banner */}
      <section className="w-full min-h-[70vh] bg-[#B36F48] text-white flex flex-col items-center justify-between py-20 px-6 sm:px-12 font-sans overflow-hidden">
        <RevealOnScroll direction='up' delay={0.4}>
          <div></div>
          <div className="flex flex-col items-center text-center max-w-4xl space-y-6">
            <span className="text-xs font-mono font-medium tracking-[0.3em] uppercase text-stone-200">
              HAVE A PROJECT IN MIND?
            </span>
            <h2 className="text-4xl sm:text-6xl lg:text-7xl font-serif font-light tracking-tight leading-[1.1]">
              Let’s create something <br />
              <span className="italic font-normal">remarkable together.</span>
            </h2>
          </div>
          <div className="pt-12 text-center">
            <button 
              onClick={onOpenModal}
              className="group inline-flex items-center gap-3 text-white text-xs uppercase tracking-widest font-medium pb-2 border-b border-white/60 hover:border-white transition-colors cursor-pointer"
            >
              <span>START A CONVERSATION</span>
              <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300" />
            </button>
          </div>
        </RevealOnScroll>
      </section>
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onInquire={onOpenModal}
      />
      <SEO
        title="Velcron Design | Architecture & Interior Design Studio Nairobi Kenya"
        description="Velcron Design is an independent architecture and interior design studio based in Nairobi, Kenya. We create refined, deeply personal spaces shaped by people, place, and craft."
        path="/"
      />

    </>
  );
}