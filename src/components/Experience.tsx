import React from 'react';
import { motion } from 'motion/react';
import { Briefcase, Calendar, MapPin, Award, CheckCircle2, ChevronRight, Building2 } from 'lucide-react';
import { experienceData } from '../data/portfolioData';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-[#F5F5F7] dark:bg-[#0A0A0C]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-bold tracking-widest uppercase text-[#007AFF]"
          >
            Professional Track Record
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#1D1D1F] dark:text-white mt-2"
          >
            Work Experience & Contributions
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-[#86868B] dark:text-neutral-400 mt-4 text-base sm:text-lg font-medium leading-relaxed"
          >
            Driving national-scale digital innovation at Ministry of IT and delivering reliable software systems.
          </motion.p>
        </div>

        {/* Timeline Container */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Central Line */}
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-0.5 bg-black/10 dark:bg-white/10 -translate-x-1/2 hidden sm:block" />

          <div className="space-y-12">
            {experienceData.map((exp, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className={`relative flex flex-col sm:flex-row items-center ${
                    isEven ? 'sm:flex-row-reverse' : ''
                  }`}
                >
                  {/* Central Timeline Dot */}
                  <div className="absolute left-4 sm:left-1/2 top-6 -translate-x-1/2 z-10 hidden sm:flex items-center justify-center">
                    <div className="w-5 h-5 rounded-full bg-[#1D1D1F] dark:bg-white border-4 border-[#F5F5F7] dark:border-[#0A0A0C] shadow-md flex items-center justify-center">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#007AFF]" />
                    </div>
                  </div>

                  {/* Card Content Box */}
                  <div className="w-full sm:w-[calc(50%-2rem)]">
                    <div className="bento-card p-6 sm:p-8 hover:scale-[1.01] transition-all">
                      
                      {exp.current && (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#34C759]/10 text-[#34C759] text-[10px] font-extrabold uppercase tracking-wider mb-3 border border-[#34C759]/20">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#34C759] animate-pulse" />
                          Current Role
                        </span>
                      )}

                      {/* Header Info */}
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div>
                          <h3 className="text-lg font-extrabold text-[#1D1D1F] dark:text-white leading-snug">
                            {exp.role}
                          </h3>
                          <p className="text-sm font-bold text-[#007AFF] flex items-center gap-1 mt-0.5">
                            <Building2 className="w-3.5 h-3.5" />
                            <span>{exp.company}</span>
                          </p>
                        </div>
                      </div>

                      {/* Period & Location Pills */}
                      <div className="flex flex-wrap items-center gap-3 text-xs text-[#86868B] dark:text-neutral-400 mb-4 font-semibold">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" />
                          {exp.period}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5" />
                          {exp.location}
                        </span>
                      </div>

                      {/* Bullet Responsibilities */}
                      <ul className="space-y-2 mb-6">
                        {exp.description.map((descItem, i) => (
                          <li key={i} className="text-xs text-[#86868B] dark:text-neutral-300 font-medium flex items-start gap-2 leading-relaxed">
                            <ChevronRight className="w-3.5 h-3.5 text-[#007AFF] shrink-0 mt-0.5" />
                            <span>{descItem}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Key Achievements Box */}
                      {exp.keyAchievements && exp.keyAchievements.length > 0 && (
                        <div className="p-3.5 rounded-2xl bg-[#F5F5F7] dark:bg-white/5 border border-black/5 dark:border-white/5 mb-4">
                          <p className="text-[11px] font-extrabold text-[#1D1D1F] dark:text-white mb-2 flex items-center gap-1">
                            <Award className="w-3.5 h-3.5 text-amber-500" /> Key Impact Metrics
                          </p>
                          <ul className="space-y-1">
                            {exp.keyAchievements.map((achieve, i) => (
                              <li key={i} className="text-[11px] text-[#86868B] dark:text-neutral-400 font-medium flex items-center gap-1.5">
                                <CheckCircle2 className="w-3 h-3 text-[#34C759] shrink-0" />
                                <span>{achieve}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* Tech Badges */}
                      <div className="flex flex-wrap gap-1.5 pt-2 border-t border-black/5 dark:border-white/5">
                        {exp.technologies.map((tech, i) => (
                          <span key={i} className="px-2.5 py-1 rounded-full bg-[#F5F5F7] dark:bg-white/5 text-[10px] font-mono font-bold text-[#1D1D1F] dark:text-neutral-300 border border-black/5 dark:border-white/5">
                            {tech}
                          </span>
                        ))}
                      </div>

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
