import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';

import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import FloatingWhatsApp from './components/FloatingWhatsApp.jsx';
import ProjectInquiryModal from './components/InquiryModal.jsx';

import LandingPage from './pages/LandingPage.jsx';
import StudioPage from './pages/StudioPage.jsx';
import ServicesPage from './pages/ServicesPage.jsx';
import WorkPage from './pages/WorkPage.jsx';
import JournalPage from './pages/JournalPage.jsx';
import CookieBanner from './components/CookieBanner.jsx';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}
// Helper to determine if the current route has a dark or light hero section
function HeaderThemeController({ onOpenModal }) {
  const location = useLocation();
  
  // Pages with dark backgrounds at the top (e.g., Home hero, Studio dark block, etc.)
  // Let's pass a theme based on path: '/' and '/studio' can be dark, others light cream (#F7F5F0)
  const isDarkTheme = location.pathname === '/';

  return <Header isDark={isDarkTheme} onOpenModal={onOpenModal} />;
}

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  return (
    <Router>
      <ScrollToTop />
      <div className="relative min-h-screen bg-[#181C19] flex flex-col justify-between selection:bg-[#B36F48] selection:text-white">
        
        {/* Dynamic Theme Header */}
        <HeaderThemeController onOpenModal={handleOpenModal} />

        <main id='main-content' className="flex-grow">
          <Routes>
            <Route path="/" element={<LandingPage onOpenModal={handleOpenModal} />} />
            <Route path="/studio" element={<StudioPage onOpenModal={handleOpenModal} />} />
            <Route path="/services" element={<ServicesPage onOpenModal={handleOpenModal} />} />
            <Route path="/work" element={<WorkPage onOpenModal={handleOpenModal} />} />
            <Route path="/journal" element={<JournalPage onOpenModal={handleOpenModal} />} />
          </Routes>
        </main>

        <Footer />
        <FloatingWhatsApp />
        <CookieBanner />

        <ProjectInquiryModal 
          isOpen={isModalOpen} 
          onClose={handleCloseModal} 
        />

      </div>
    </Router>
  );
}