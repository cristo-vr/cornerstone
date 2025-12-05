import React from 'react';
import { motion } from 'framer-motion';

export const Manifesto: React.FC = () => {
  return (
    <section className="py-40 bg-background relative overflow-hidden flex items-center justify-center border-b border-steel/20">
      {/* Subtle Background Architectural Line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-32 bg-gradient-to-b from-steel to-transparent opacity-40" />
      
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="text-center"
        >
          <h2 className="font-display font-bold text-5xl md:text-7xl text-mist mb-12 tracking-tight leading-tight">
            The Architecture of <br />
            <span className="text-white">Human Potential.</span>
          </h2>

          <p className="font-body text-xl md:text-2xl text-mist/80 leading-relaxed mb-16 mx-auto max-w-3xl">
            The noise in the AI space is deafening. Everyone is talking about speed, replacing headcount, and the newest models. They missed the point.
            <br /><br />
            A foundation isn't built for its own sake; it's built to support the life inside the structure. At Cornerstone, we believe AI is that foundation. We don't automate to replace your people; we automate to liberate them from the drudgery of administration so they can focus on high-value strategy and creativity. We build the 'digital concrete'—stable, reliable, invisible—that allows your team to scale exponentially without burning out.
            <br /><br />
            The greatest danger today isn't moving too fast. It's standing still while the ground shifts beneath you.
          </p>

          <div className="relative inline-block">
            <h3 className="font-display font-bold text-2xl md:text-4xl text-orange uppercase tracking-widest relative z-10">
              Don't fear AI, fear ignoring it.
            </h3>
            {/* Text Glow */}
            <div className="absolute inset-0 bg-orange/20 blur-xl -z-10 rounded-full opacity-50" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};