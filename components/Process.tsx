import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Hammer, Cog } from 'lucide-react';
import { ProcessStep } from '../types';
import { brandColors, brandEffects } from '../brand';

const steps: ProcessStep[] = [
  {
    number: "01",
    title: "Blueprint",
    description: "We don't just look at code. We map your human workflows. We identify where your team is burning out on low-leverage tasks and architect a plan to liberate them."
  },
  {
    number: "02",
    title: "Foundation Build",
    description: "Building the 'Digital Concrete'. We install robust AI infrastructure that runs in the background - stable, invisible, and reliable - so your team can trust the output."
  },
  {
    number: "03",
    title: "Apply & Adopt",
    description: "Turn the systems on and keep them on. We embed the workflows into your team's daily habits, measure outcomes, and tune until everyone sees the lift."
  }
];

const clamp = (value: number, min = 0, max = 1) => Math.min(Math.max(value, min), max);
const stepProgressForIndex = (progress: number, index: number, total: number) => {
  if (total === 0) return 0;
  const start = index / total;
  const end = (index + 1) / total;
  return clamp((progress - start) / (end - start));
};

const BlueprintRoll = ({ className = '' }: { className?: string }) => {
  return (
    <svg
      viewBox="0 0 160 120"
      className={`w-28 h-28 ${className}`}
      fill="none"
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="22" y="26" width="116" height="68" rx="8" stroke="currentColor" />
      <path d="M22 50h116" stroke="currentColor" opacity="0.6" />
      <path d="M46 66h68M46 78h52M46 90h40" stroke="currentColor" opacity="0.6" />
      <path d="M118 26v18h20" stroke="currentColor" />
      <rect x="34" y="38" width="16" height="6" rx="2" stroke="currentColor" />
    </svg>
  );
};

export const Process: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const section = sectionRef.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
      const sectionTop = rect.top + window.scrollY;
      const sectionHeight = rect.height;

      // Start lighting slightly before the section fully enters view, finish slightly after it leaves.
      const start = sectionTop - viewportHeight * 0.3;
      const end = sectionTop + sectionHeight - viewportHeight * 0.3;
      const rawProgress = (window.scrollY - start) / (end - start);
      setScrollProgress(clamp(rawProgress));
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return (
    <section id="process" ref={sectionRef} className="py-32 bg-background relative overflow-hidden">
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
          <div className="absolute left-[20px] md:left-1/2 top-0 bottom-0 w-[1px] -translate-x-1/2 hidden md:block">
            <div className="absolute inset-0 bg-steel/60" />
            <div
              className="absolute left-0 top-0 w-full bg-orange transition-[height] duration-200"
              style={{ height: `${scrollProgress * 100}%` }}
            />
            <div
              className="absolute left-1/2 -translate-x-1/2 w-10 h-24 bg-orange/25 blur-3xl rounded-full"
              style={{ top: `${scrollProgress * 100}%`, transform: 'translate(-50%, -50%)' }}
            />
          </div>

          <div className="space-y-24">
            {steps.map((step, index) => {
              const stepProgress = stepProgressForIndex(scrollProgress, index, steps.length);
              const isActive = stepProgress > 0;
              const numberOpacity = 0.25 + stepProgress * 0.75;

              return (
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
                    <span
                      className="font-display text-6xl font-bold text-steel/20 mb-4 block transition-colors duration-300"
                      style={{
                        color: isActive ? brandColors.accent : undefined,
                        opacity: numberOpacity
                      }}
                    >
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
                  <div
                    className="relative z-10 hidden md:flex items-center justify-center w-12 h-12 bg-surface border rounded-none rotate-45 shrink-0 group transition-colors duration-300"
                    style={{
                      borderColor: isActive ? brandColors.accent : undefined,
                      boxShadow: isActive ? brandEffects.accentGlow(0.35) : undefined
                    }}
                  >
                    <div
                      className="w-2 h-2 transition-colors duration-500"
                      style={{ backgroundColor: isActive ? brandColors.accent : brandColors.steel }}
                    />
                  </div>

                  {/* Visual / Icon Placeholder */}
                  <div className="flex-1 flex justify-center w-full md:w-auto">
                    <div
                      className={`w-full max-w-xs h-40 bg-surface border border-steel/50 flex items-center justify-center relative group overflow-hidden ${
                        index % 2 === 0 ? 'md:ml-auto' : 'md:mr-auto'
                      }`}
                      style={{
                        borderColor: isActive ? brandColors.accent : undefined,
                        boxShadow: isActive ? brandEffects.accentGlow(0.2) : undefined
                      }}
                    >
                      <div className="absolute inset-0 bg-grid-pattern opacity-[0.05]" />
                      {index === 0 && <BlueprintRoll className="w-12 h-12 text-steel group-hover:text-orange transition-colors duration-500" />}
                      {index === 1 && <Hammer className="w-12 h-12 text-steel group-hover:text-orange transition-colors duration-500" strokeWidth={1} />}
                      {index === 2 && <Cog className="w-12 h-12 text-steel group-hover:text-orange transition-colors duration-500" strokeWidth={1} />}
                      
                      {/* Hover Border Glow */}
                      <div className="absolute inset-0 border border-transparent group-hover:border-orange/20 transition-colors duration-500" />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
