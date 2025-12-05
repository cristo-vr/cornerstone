import React from 'react';
import { motion } from 'framer-motion';
import { Bot, Database, Workflow, Shield, Zap, BarChart3 } from 'lucide-react';
import { ServiceItem } from '../types';

const services: ServiceItem[] = [
  {
    title: "Autonomous Agents",
    description: "24/7 Customer support and outreach agents that never sleep, handling tier-1 tasks autonomously.",
    icon: Bot
  },
  {
    title: "Workflow Orchestration",
    description: "Connecting your disparate apps (Slack, CRM, Email) into a unified, self-driving ecosystem.",
    icon: Workflow
  },
  {
    title: "CRM Architecture",
    description: "Structured data entry and management. Keep your sales pipeline sanitary without manual input.",
    icon: Database
  },
  {
    title: "Enterprise Security",
    description: "Data governance and privacy-first implementation. We keep your proprietary data within your walls.",
    icon: Shield
  },
  {
    title: "Predictive Analytics",
    description: "Turn raw data into actionable foresight. Spot trends before your competitors do.",
    icon: BarChart3
  },
  {
    title: "Legacy Integration",
    description: "Bridging the gap between ancient on-prem software and modern AI capabilities.",
    icon: Zap
  }
];

export const Services: React.FC = () => {
  return (
    <section id="services" className="py-32 bg-surface border-t border-steel relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-20">
          <h2 className="font-display font-bold text-4xl text-mist">
            The <span className="text-orange">Arsenal</span>.
          </h2>
          <p className="mt-4 text-mist/60 font-body max-w-xl">
            A suite of heavy-duty tools designed to reinforce your operational structure.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="group p-8 bg-background border border-steel/40 hover:border-orange/30 transition-all duration-300 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-10 transition-opacity duration-500">
                 <service.icon className="w-32 h-32 text-orange" strokeWidth={0.5} />
              </div>

              <div className="relative z-10">
                <div className="w-10 h-10 mb-6 flex items-center justify-center border border-steel rounded-sm group-hover:bg-orange group-hover:border-orange transition-colors duration-300">
                  <service.icon className="w-5 h-5 text-mist group-hover:text-background transition-colors" />
                </div>
                <h3 className="font-display font-bold text-xl text-mist mb-3 group-hover:text-orange transition-colors">
                  {service.title}
                </h3>
                <p className="font-body text-sm text-mist/60 leading-relaxed">
                  {service.description}
                </p>
              </div>

              {/* Corner Accent */}
              <div className="absolute bottom-0 left-0 w-0 h-[1px] bg-orange group-hover:w-full transition-all duration-500 ease-in-out" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};