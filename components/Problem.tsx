import React from 'react';
import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Line, LineChart } from 'recharts';
import { brandColors } from '../brand';

// Data representing the "Growth Paradox"
// revenue = The Ideal (Cornerstone Trajectory)
// chaos = The Reality (Cost/Complexity skyrocketing)
const data = [
  { name: 'Start', revenue: 10, chaos: 12 },
  { name: 'Phase 1', revenue: 25, chaos: 28 },
  { name: 'Phase 2', revenue: 45, chaos: 55 },
  { name: 'Phase 3', revenue: 65, chaos: 90 }, // Chaos overtakes
  { name: 'Phase 4', revenue: 80, chaos: 135 },
  { name: 'Phase 5', revenue: 90, chaos: 180 },
];

export const Problem: React.FC = () => {
  return (
    <section id="problem" className="py-32 bg-surface relative border-y border-steel overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <h2 className="font-display font-bold text-4xl text-mist mb-6">
              The Growth <span className="text-orange">Paradox</span>.
            </h2>
            <p className="font-body text-mist/70 text-lg leading-relaxed mb-8">
              More clients should mean more profit. But without proper infrastructure, it means more chaos. 
              <br /><br />
              As you scale, operational drag increases exponentially while revenue growth becomes linear. 
              Margins vanish into hiring sprees and fire-fighting. We call this the <strong className="text-white">Capacity Ceiling</strong>.
            </p>
            
            <div className="space-y-4 font-mono text-xs tracking-widest">
              <div className="flex items-center gap-4">
                <div className="w-8 h-[2px] bg-orange"></div>
                <span className="text-mist/50 uppercase">Operational Chaos (Cost)</span>
              </div>
               <div className="flex items-center gap-4">
                <div className="w-8 h-[2px] bg-white"></div>
                <span className="text-mist/50 uppercase">Cornerstone Growth (Revenue)</span>
              </div>
            </div>
          </motion.div>

          {/* Chart */}
          <motion.div
             initial={{ opacity: 0, scale: 0.95 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true, margin: "-100px" }}
             transition={{ duration: 1.2, ease: "easeOut" }}
             className="h-[400px] w-full bg-background/50 border border-steel/30 rounded-lg p-6 relative overflow-hidden group"
          >
            <div className="absolute top-4 right-4 text-[10px] font-mono text-steel uppercase tracking-widest z-10">Fig 1.0 - The Ceiling</div>
            
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke={brandColors.steel} vertical={false} horizontal={false} />
                {/* Hidden Axis */}
                <XAxis dataKey="name" hide />
                <YAxis hide />
                
                <Tooltip 
                  cursor={{ stroke: brandColors.steel, strokeWidth: 1 }}
                  contentStyle={{ backgroundColor: brandColors.surface, borderColor: brandColors.steel, color: brandColors.mist, fontSize: '12px' }}
                  itemStyle={{ fontFamily: 'Manrope' }}
                />
                
                {/* Chaos Line (Red/Orange) */}
                <Line 
                  type="monotone" 
                  dataKey="chaos" 
                  stroke={brandColors.accent} 
                  strokeWidth={2}
                  dot={false}
                  strokeDasharray="5 5"
                  activeDot={{ r: 4, fill: brandColors.accent }}
                  animationDuration={2000}
                />

                {/* Cornerstone Line (White/Mist) */}
                <Line 
                  type="monotone" 
                  dataKey="revenue" 
                  stroke={brandColors.white} 
                  strokeWidth={2}
                  dot={false}
                  activeDot={{ r: 4, fill: brandColors.white }}
                  animationDuration={2500}
                />
              </LineChart>
            </ResponsiveContainer>
            
            {/* Decorative Grid Overlay */}
            <div className="absolute inset-0 bg-grid-pattern bg-[length:20px_20px] opacity-[0.05] pointer-events-none" />
          </motion.div>

        </div>
      </div>
    </section>
  );
};
