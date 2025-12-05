import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { Button } from './ui/Button';
import { brandEffects } from '../brand';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${
        scrolled ? 'bg-background/80 backdrop-blur-md border-steel' : 'bg-transparent border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          {/* Orange accent square */}
          <div
            className="w-3 h-3 bg-orange rotate-45"
            style={{ boxShadow: brandEffects.accentGlow(0.3) }}
          />
          <span className="font-display font-bold text-xl tracking-[0.2em] text-mist">
            CORNERSTONE
          </span>
        </div>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#problem" className="text-sm text-mist/60 hover:text-orange transition-colors font-body">The Problem</a>
          <a href="#process" className="text-sm text-mist/60 hover:text-orange transition-colors font-body">Process</a>
          <a href="#services" className="text-sm text-mist/60 hover:text-orange transition-colors font-body">Services</a>
          <Button variant="outline">Book Strategy</Button>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden">
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-mist hover:text-orange transition-colors">
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden bg-background border-b border-steel overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-6">
              <a href="#problem" onClick={() => setMobileMenuOpen(false)} className="text-mist hover:text-orange font-display">The Problem</a>
              <a href="#process" onClick={() => setMobileMenuOpen(false)} className="text-mist hover:text-orange font-display">Process</a>
              <a href="#services" onClick={() => setMobileMenuOpen(false)} className="text-mist hover:text-orange font-display">Services</a>
              <Button variant="outline" className="w-full">Book Strategy</Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};
