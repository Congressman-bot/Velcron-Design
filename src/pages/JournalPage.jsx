import React, { useState } from 'react';
import { motion } from 'framer-motion';
import SEO from '../components/SEO.jsx';

const JOURNAL_ARTICLES = [
  {
    id: '01',
    category: 'MATERIALS',
    date: '08.14.25',
    title: 'The quiet power of natural materials',
    excerpt: 'On patina, permanence, and choosing materials that become more beautiful with time.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1000',
    link: '#read-story',
  },
  {
    id: '02',
    category: 'POINT OF VIEW',
    date: '06.22.25',
    title: 'In praise of the imperfect',
    excerpt: 'Why variation, craft, and the mark of the maker give a room its soul.',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1000',
    link: '#read-story',
  },
  {
    id: '03',
    category: 'ARCHITECTURE',
    date: '04.09.25',
    title: 'Light as a material',
    excerpt: 'Shaping rooms around the subtle movement of natural light throughout the day.',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1000',
    link: '#read-story',
  },
  {
    id: '04',
    category: 'IN CONVERSATION',
    date: '02.18.25',
    title: 'A conversation with Lena Ortiz',
    excerpt: 'The ceramic artist on process, place, and finding beauty through repetition.',
    image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&q=80&w=1000',
    link: '#read-story',
  },
];

export default function JournalPage({ onOpenModal }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <div className="w-full bg-[#F7F5F0] text-[#1C231E] font-sans selection:bg-[#B36F48] selection:text-white">
      
      {/* =========================================================
          1. HERO SECTION ("Ideas, objects & observations.")
      ========================================================= */}
      <section className="pt-36 pb-20 sm:pt-44 sm:pb-28 px-6 sm:px-12 lg:px-20 border-b border-stone-300/80">
        <div className="max-w-7xl mx-auto">
          
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-[10px] sm:text-xs font-mono tracking-[0.25em] text-stone-600 uppercase block mb-8"
          >
            FIELD NOTES
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="font-serif text-5xl sm:text-7xl lg:text-[5.5rem] leading-[1.05] tracking-tight font-normal"
          >
            <span className="block text-[#1C231E]">Ideas, objects &</span>
            <span className="block italic text-[#B36F48] font-light mt-1">
              observations.
            </span>
          </motion.h1>

        </div>
      </section>

      {/* =========================================================
          2. LATEST STORIES GRID (01 to 04 Articles)
      ========================================================= */}
      <section className="py-24 sm:py-32 px-6 sm:px-12 lg:px-20 border-b border-stone-300/80">
        <div className="max-w-7xl mx-auto">
          
          {/* Subheader Tracker */}
          <div className="flex justify-between items-center mb-16 text-xs font-mono tracking-[0.2em] uppercase text-stone-500">
            <span>01 &nbsp; LATEST STORIES</span>
            <span>ISSUE NO. 04</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 lg:gap-x-20 gap-y-28">
            {JOURNAL_ARTICLES.map((article, index) => {
              const isEven = index % 2 !== 0;

              return (
                <motion.article
                  key={article.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.8, delay: (index % 2) * 0.15 }}
                  className={`flex flex-col group ${isEven ? 'md:mt-24' : ''}`}
                >
                  {/* Image Container with Editorial Number Overlay */}
                  <div className="w-full aspect-[4/4.5] overflow-hidden bg-stone-200 relative cursor-pointer mb-6">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-1000 ease-out"
                      loading='lazy'
                      decoding='async'
                    />
                    {/* Index Number Overlay */}
                    <span className="absolute bottom-4 left-4 text-xs font-serif italic text-white bg-black/40 backdrop-blur-xs px-2.5 py-1">
                      {article.id}
                    </span>
                  </div>

                  {/* Metadata */}
                  <span className="text-[10px] font-mono tracking-[0.2em] text-stone-500 uppercase block mb-3">
                    {article.category} &nbsp;·&nbsp; {article.date}
                  </span>

                  {/* Title & Excerpt */}
                  <h3 className="font-serif text-3xl sm:text-4xl font-normal text-[#1C231E] group-hover:text-[#B36F48] transition-colors mb-3">
                    {article.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-600 font-light leading-relaxed mb-6">
                    {article.excerpt}
                  </p>

                  {/* Read Story Action Link */}
                  <div>
                    <a
                      href={article.link}
                      className="inline-flex items-center gap-2 text-[10px] font-mono tracking-[0.2em] uppercase text-[#1C231E] group-hover:text-[#B36F48] transition-colors"
                    >
                      <span>READ THE STORY</span>
                      <span className="transform group-hover:translate-x-1.5 transition-transform duration-300">
                        →
                      </span>
                    </a>
                  </div>

                </motion.article>
              );
            })}
          </div>

        </div>
      </section>

      {/* =========================================================
          3. NEWSLETTER SUBSCRIPTION SECTION ("A considered note...")
      ========================================================= */}
      <section className="py-28 sm:py-36 px-6 sm:px-12 lg:px-20 border-b border-stone-300/80 text-center">
        <div className="max-w-3xl mx-auto">
          
          <span className="text-[10px] font-mono tracking-[0.25em] text-stone-600 uppercase block mb-4">
            LETTERS FROM THE STUDIO
          </span>

          <h2 className="font-serif text-4xl sm:text-6xl font-normal text-[#1C231E] tracking-tight mb-12 leading-tight">
            A considered note,
            <br />
            now and then.
          </h2>

          {!subscribed ? (
            <form onSubmit={handleSubscribe} className="relative max-w-xl mx-auto mt-8">
              <div className="flex items-center justify-between border-b border-stone-400 pb-3">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  className="w-full bg-transparent text-sm text-stone-900 placeholder-stone-500 focus:outline-none"
                />
                <button
                  type="submit"
                  className="group inline-flex items-center gap-2 text-[10px] font-mono tracking-[0.2em] uppercase text-stone-900 hover:text-[#B36F48] transition-colors shrink-0 ml-4 cursor-pointer"
                >
                  <span>SUBSCRIBE</span>
                  <span className="transform group-hover:translate-x-1 transition-transform">
                    →
                  </span>
                </button>
              </div>
            </form>
          ) : (
            <div className="py-4 text-xs font-mono tracking-widest text-[#B36F48] uppercase">
              ✓ Thank you for subscribing to our field notes.
            </div>
          )}

        </div>
      </section>

      {/* =========================================================
          4. TERRACOTTA CTA BANNER ("Have a space in mind?")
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
        title="Journal & Design Process | Velcron Design Nairobi"
        description="Read our latest design essays, material studies, architectural explorations, and behind-the-scenes insights from our studio in Nairobi."
        path='/journal'
      />
    </div>
  );
}
