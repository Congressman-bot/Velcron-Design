import React from 'react';
import footerlogo from '../assets/footerlogo.png';
export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer className="w-full bg-[#181C19] text-stone-300 py-16 px-6 sm:px-12 lg:px-20 font-sans border-t border-stone-800/40">
      <div className="max-w-7xl mx-auto">
        
        {/* Main Footer Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-20 items-start">
          
          {/* Brand Logo & Mark */}
          <div className="md:col-span-5 flex items-center gap-3">
            <img src={footerlogo} alt="Velcron Design" className='h-12 w-auto object-contain mix-blend-screen' loading='lazy' decoding='async' />
          </div>

          {/* Visit / Address Column */}
          <div className="md:col-span-2 space-y-3">
            <span className="text-[10px] font-mono tracking-[0.25em] text-stone-500 uppercase block">
              VISIT
            </span>
            <div className="text-xs font-light text-stone-300 space-y-1">
              <p>24 West Mercer Street</p>
              <p>New York, NY 10013</p>
            </div>
          </div>

          {/* Connect Column */}
          <div className="md:col-span-3 space-y-3">
            <span className="text-[10px] font-mono tracking-[0.25em] text-stone-500 uppercase block">
              CONNECT
            </span>
            <div className="text-xs font-light text-stone-300 space-y-1">
              <a 
                href="mailto:studio@velcrondesign.com" 
                className="block hover:text-white transition-colors"
              >
                studio@velcrondesign.com
              </a>
              <a 
                href="tel:+254798866287" 
                className="block hover:text-white transition-colors"
              >
                +254 798 866 287
              </a>
            </div>
          </div>

          {/* Follow Column */}
          <div className="md:col-span-2 space-y-3">
            <span className="text-[10px] font-mono tracking-[0.25em] text-stone-500 uppercase block">
              FOLLOW
            </span>
            <div className="text-xs font-light text-stone-300 space-y-1">
              <a 
                href="https://instagram.com/velcron_design" 
                target="_blank" 
                rel="noreferrer" 
                className="block hover:text-white transition-colors"
              >
                Instagram
              </a>
              <a 
                href="https://pinterest.com/velcron_design" 
                target="_blank" 
                rel="noreferrer" 
                className="block hover:text-white transition-colors"
              >
                Pinterest
              </a>
              <a 
                href="https://facebook.com/velcron_design" 
                target="_blank" 
                rel="noreferrer" 
                className="block hover:text-white transition-colors"
              >
                Facebook
              </a>
            </div>
          </div>
        </div>

        {/* Divider Line */}
        <div className="w-full h-[1px] bg-stone-800/80 mb-8"></div>

        {/* Bottom Bar: Copyright & Back to Top */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-[15px] font-mono tracking-widest text-stone-500 uppercase">
          <p>© 2025 VELCRON DESIGN STUDIO</p>

          <button 
            onClick={scrollToTop}
            className="hover:text-stone-300 transition-colors flex items-center gap-1 focus:outline-none"
          >
            <span>Back to top</span>
            <span>↑</span>
          </button>
        </div>

      </div>
    </footer>
  );
}
