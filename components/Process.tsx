import React from 'react';
import { motion } from 'framer-motion';
import { Scan, Hammer, TrendingUp } from 'lucide-react';
import { ProcessStep } from '../types';

const steps: ProcessStep[] = [
  {
    number: "01",
    title: "Blueprint",
    description: "We don't just look at code. We map your human workflows. We identify where your team is burning out on low-leverage tasks and architect a plan to liberate them."
  },
  {
    number: "02",
    title: "Foundation Build",
    description: "Building the 'Digital Concrete'. We install robust AI infrastructure that runs in the background—stable, invisible, and reliable—so your team can trust the output."
  },
  {
    number: "03",
    title: "Scale & Optimize",
    description: "The Exponential Team. With the foundation laid, your current team handles 10x the volume without 10x the stress. You hire for creativity, not for capacity."
  }
];

export const Process: React.FC = () => {
  return (
    <section id="process" className="py-32 bg-background relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-6">
        
        <div className="text-center mb-24">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display font-bold text-4xl text-mist"
          >
            The Structural <span className="text-orange">Protocol</span>
          </motion.h2>
          <div className="w-[1px] h-20 bg-gradient-to-b from-transparent via-orange to-transparent mx-auto mt-8" />
        </div>

        <div className="relative">
          {/* Vertical Pillar Line */}
          <div className="absolute left-[20px] md:left-1/2 top-0 bottom-0 w-[1px] bg-steel -translate-x-1/2 hidden md:block" />

          <div className="space-y-24">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className={`flex flex-col md:flex-row items-center gap-12 ${
                  index % 2 === 0 ? 'md:text-right' : 'md:flex-row-reverse md:text-left'
                }`}
              >
                {/* Text Content */}
                <div className="flex-1">
                  <span className="font-display text-6xl font-bold text-steel/20 mb-4 block">
                    {step.number}
                  </span>
                  <h3 className="font-display text-2xl text-mist mb-4 font-bold uppercase tracking-wide">
                    {step.title}
                  </h3>
                  <p className="font-body text-mist/60 leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Center Node */}
                <div className="relative z-10 hidden md:flex items-center justify-center w-12 h-12 bg-surface border border-steel rounded-none rotate-45 shrink-0 group">
                  <div className="w-2 h-2 bg-steel group-hover:bg-orange transition-colors duration-500" />
                </div>

                {/* Visual / Icon Placeholder */}
                <div className="flex-1 flex justify-center w-full md:w-auto">
                   <div className={`w-full max-w-xs h-40 bg-surface border border-steel/50 flex items-center justify-center relative group overflow-hidden ${
                      index % 2 === 0 ? 'md:ml-auto' : 'md:mr-auto'
                   }`}>
                      <div className="absolute inset-0 bg-grid-pattern opacity-[0.05]" />
                      {index === 0 && <Scan className="w-12 h-12 text-steel group-hover:text-orange transition-colors duration-500" strokeWidth={1} />}
                      {index === 1 && <Hammer className="w-12 h-12 text-steel group-hover:text-orange transition-colors duration-500" strokeWidth={1} />}
                      {index === 2 && <TrendingUp className="w-12 h-12 text-steel group-hover:text-orange transition-colors duration-500" strokeWidth={1} />}
                      
                      {/* Hover Border Glow */}
                      <div className="absolute inset-0 border border-transparent group-hover:border-orange/20 transition-colors duration-500" />
                   </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};