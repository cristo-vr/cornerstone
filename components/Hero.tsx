import React, { Suspense } from 'react';
import { motion } from 'framer-motion';
import { Button } from './ui/Button';
import { ArrowDown } from 'lucide-react';
import { InteractiveScene } from './InteractiveScene';
import { brandEffects } from '../brand';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-grid-pattern bg-[length:40px_40px] opacity-[0.03] pointer-events-none" />
      
      {/* Ambient Light - Subtle Orange Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orange opacity-[0.02] blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10 w-full">
        
        {/* Text Content */}
        <div className="order-2 lg:order-1 flex flex-col items-start space-y-8 pointer-events-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
            className="flex items-center gap-3 border border-steel/50 px-3 py-1 rounded-full bg-surface/50 backdrop-blur-sm"
          >
            {/* Tiny Orange Dot */}
            <div
              className="w-1.5 h-1.5 bg-orange rounded-full animate-pulse"
              style={{ boxShadow: brandEffects.accentGlow(0.6) }}
            />
            <span className="text-xs uppercase tracking-widest text-mist/60 font-display">The Age of AI is here. Are you ready?</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: "easeOut", delay: 0.4 }}
            className="font-display font-bold text-5xl md:text-7xl leading-[1.1] text-mist"
          >
            Build The <br />
            <span className="text-white relative inline-block">
              Foundation
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ duration: 1, delay: 1.2 }}
                className="absolute bottom-2 left-0 h-3 bg-orange/20 -z-10"
              />
            </span> <br />
            For Growth.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: "easeOut", delay: 0.6 }}
            className="font-body text-lg text-mist/60 max-w-lg leading-relaxed"
          >
            We help fast-growing SMBs break their capacity ceiling by installing intelligent AI infrastructure. Build robust, scalable systems that last.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: "easeOut", delay: 0.8 }}
            className="flex flex-wrap gap-4"
          >
            <Button>View Blueprints</Button>
            <Button variant="outline">Our Philosophy</Button>
          </motion.div>
        </div>

        {/* Visual Content - Interactive 3D Scene */}
        <div className="order-1 lg:order-2 h-[500px] md:h-[600px] w-full relative z-0">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="w-full h-full"
          >
             <div className="w-full h-full rounded-xl border border-steel/40 bg-surface/40 backdrop-blur-sm shadow-[0_0_0_1px_rgba(255,255,255,0.02)] overflow-hidden">
               <Suspense fallback={<div className="w-full h-full flex items-center justify-center text-steel font-mono text-xs">Loading Architecture...</div>}>
                  <InteractiveScene />
               </Suspense>
             </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none"
      >
        <span className="text-[10px] uppercase tracking-[0.2em] text-steel">Scroll</span>
        <ArrowDown className="text-orange animate-bounce w-4 h-4" />
      </motion.div>
    </section>
  );
};
