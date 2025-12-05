import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-background pt-24 pb-12 border-t border-steel">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
          <div>
             <h2 className="font-display font-bold text-5xl text-mist mb-8">
              Stay on the right side of <span className="text-orange">history</span>.
            </h2>
             <button className="group flex items-center gap-2 text-mist font-display uppercase tracking-widest text-sm hover:text-orange transition-colors">
              Book Strategy Call <ArrowUpRight className="w-4 h-4 group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
          
          <div className="grid grid-cols-2 gap-8 md:justify-items-end">
            <div className="flex flex-col gap-4">
              <h4 className="font-display font-bold text-mist text-sm uppercase tracking-widest">Sitemap</h4>
              <a href="#problem" className="text-mist/60 hover:text-orange text-sm font-body transition-colors">Paradox</a>
              <a href="#process" className="text-mist/60 hover:text-orange text-sm font-body transition-colors">Protocol</a>
              <a href="#services" className="text-mist/60 hover:text-orange text-sm font-body transition-colors">Arsenal</a>
            </div>
            <div className="flex flex-col gap-4">
              <h4 className="font-display font-bold text-mist text-sm uppercase tracking-widest">Legal</h4>
              <a href="#" className="text-mist/60 hover:text-orange text-sm font-body transition-colors">Privacy</a>
              <a href="#" className="text-mist/60 hover:text-orange text-sm font-body transition-colors">Terms</a>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-steel/30">
          <div className="flex items-center gap-2 mb-4 md:mb-0">
             <div className="w-2 h-2 bg-orange rotate-45" />
             <span className="font-display font-bold text-sm tracking-widest text-mist">CORNERSTONE</span>
          </div>
          <p className="font-body text-xs text-mist/40 uppercase tracking-wider">
            © 2024 Cornerstone AI Inc. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};