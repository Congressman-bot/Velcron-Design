import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import logo from '../assets/logo.png';

export default function Header({ onOpenModal, isDark = true }) {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Studio', path: '/studio' },
        { name: 'Services', path: '/services' },
        { name: 'Work', path: '/work' },
        { name: 'Journal', path: '/journal' },
    ];

    return (
        <div className="relative w-full">
            {/* 1. Main Navbar Header - Adapts border and background blur based on theme */}
            <header className={`absolute top-0 left-0 w-full z-50 px-6 sm:px-6 lg:px-8 py-8 font-sans transition-colors duration-500 backdrop-blur-sm ${
                isDark 
                    ? 'border-b border-white/20 bg-black/20' 
                    : 'border-b border-stone-300/60 bg-[#F7F5F0]/60'
            }`}>
                <div className="max-w-7xl mx-auto flex items-center justify-between">
                
                {/* Brand Logo */}
                <NavLink to="/" className="flex items-center gap-3 cursor-pointer group z-50">
                    <img 
                        src={logo} 
                        alt="Velcron Design" 
                        className={`h-12 w-auto object-contain transition-all duration-500 ${
                            isDark ? 'mix-blend-screen' : 'brightness-0 contrast-200'
                        }`}
                        loading='lazy'
                        decoding='async'
                    />
                </NavLink>

                {/* Desktop Navigation */}
                <nav className="hidden lg:flex items-center space-x-10 px-3">
                    {navLinks.map((link) => (
                        <NavLink
                            key={link.name}
                            to={link.path}
                            className={({ isActive }) => `group relative text-xs uppercase tracking-widest font-light transition-colors py-1 ${
                                isActive 
                                    ? 'text-[#B36F48] pointer-events-none' 
                                    : isDark 
                                        ? 'text-stone-300 hover:text-white' 
                                        : 'text-stone-600 hover:text-[#B36F48]'
                            }`}
                        >
                            <span>{link.name}</span>
                            {/* Underline Animation */}
                            <span className="absolute left-0 bottom-0 w-full h-[1px] bg-[#B36F48] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
                        </NavLink>
                    ))}
                </nav>

                {/* Right Action Link (Desktop) */}
                <div className="hidden lg:block">
                    <button
                        onClick={onOpenModal}
                        className={`group inline-flex items-center gap-3 text-xs uppercase tracking-widest font-medium focus:outline-none cursor-pointer transition-colors ${
                            isDark ? 'text-white hover:text-stone-200' : 'text-stone-900 hover:text-[#B36F48]'
                        }`}
                    >
                        <span>Start a Project</span>
                        <div className="w-7 h-7 flex items-center justify-center group-hover:transition-all duration-300">
                            <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 transition-transform" />
                        </div>
                    </button>
                </div>

                {/* Mobile Hamburger / Close Button */}
                <button
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    aria-label="Toggle navigation menu"
                    className={`lg:hidden z-50 focus:outline-none p-2 flex flex-col justify-center items-end gap-1.5 w-8 h-8 cursor-pointer transition-colors ${
                        isDark ? 'text-white' : 'text-stone-900'
                    }`}
                >
                    <span className={`block h-[1px] transition-all duration-300 ease-out ${
                        isDark ? 'bg-white' : 'bg-stone-900'
                    } ${isMenuOpen ? 'w-6 translate-y-1 rotate-45' : 'w-6'}`}></span>
                    <span className={`block h-[1px] transition-all duration-300 ease-out ${
                        isDark ? 'bg-white' : 'bg-stone-900'
                    } ${isMenuOpen ? 'w-6 -translate-y-1 -rotate-45' : 'w-4'}`}></span>
                </button>
                </div>
            </header>

            {/* 2. Full-Screen Mobile Drawer Menu (Always dark themed for luxury contrast) */}
            <div
                className={`fixed inset-0 bg-[#242D26] z-40 flex flex-col justify-between px-8 pt-32 pb-16 transition-all duration-500 ease-in-out lg:hidden ${
                isMenuOpen
                    ? 'opacity-100 pointer-events-auto translate-y-0'
                    : 'opacity-0 pointer-events-none -translate-y-4'
                }`}
            >
                <nav className="flex flex-col space-y-8">
                    {navLinks.map((link) => (
                        <NavLink
                            key={link.name}
                            to={link.path}
                            onClick={() => setIsMenuOpen(false)}
                            className={({ isActive }) => `group inline-block w-max text-4xl sm:text-5xl font-serif transition-colors relative py-1 ${
                                isActive ? 'text-stone-300 pointer-events-none' : 'text-stone-100 hover:text-stone-300'
                            }`}
                        >
                            <span>{link.name}</span>
                            <span className="absolute left-0 bottom-0 w-full h-[1px] bg-stone-100 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
                        </NavLink>
                    ))}
                </nav>

                <div className="pt-8 border-t border-stone-600/40">
                    <button
                        onClick={() => {
                            setIsMenuOpen(false);
                            onOpenModal();
                        }}
                        className="group inline-flex items-center gap-3 text-stone-200 text-xs uppercase tracking-widest font-medium focus:outline-none cursor-pointer"
                    >
                        <span>Start a Project</span>
                        <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    );
}
