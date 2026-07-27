import React from 'react';
import { motion } from 'motion/react';
import { GraduationCap, Award, ShieldCheck, CheckCircle2, Calendar, MapPin, BookOpen } from 'lucide-react';
import { educationData, certificationsData } from '../data/portfolioData';

export const EducationCertifications: React.FC = () => {
  return (
    <section id="education" className="py-24 relative overflow-hidden bg-[#F5F5F7] dark:bg-[#0A0A0C]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-bold tracking-widest uppercase text-[#007AFF]"
          >
            Academic & Industry Credentials
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#1D1D1F] dark:text-white mt-2"
          >
            Education & Certifications
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Education */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="text-xl font-extrabold text-[#1D1D1F] dark:text-white flex items-center gap-2 mb-4">
              <GraduationCap className="w-5 h-5 text-[#007AFF]" />
              <span>Academic Qualification</span>
            </h3>

            {educationData.map((edu, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bento-card p-6 sm:p-8 hover:scale-[1.01] transition-all"
              >
                {/* Distinction Banner */}
                {edu.distinction && (
                  <div className="mb-4 p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-start gap-3">
                    <Award className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-extrabold text-amber-700 dark:text-amber-400">Award Distinction</p>
                      <p className="text-xs text-[#1D1D1F] dark:text-neutral-300 font-medium mt-0.5 leading-snug">
                        {edu.distinction}
                      </p>
                    </div>
                  </div>
                )}

                <h4 className="text-xl font-extrabold text-[#1D1D1F] dark:text-white leading-snug">
                  {edu.degree}
                </h4>

                <p className="text-sm font-bold text-[#007AFF] mt-1">
                  {edu.institution}
                </p>

                <div className="flex flex-wrap items-center gap-4 text-xs text-[#86868B] dark:text-neutral-400 my-3 font-semibold">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {edu.period}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    {edu.location}
                  </span>
                </div>

                <div className="mt-4 pt-4 border-t border-black/5 dark:border-white/5">
                  <p className="text-xs font-bold text-[#1D1D1F] dark:text-white mb-2 flex items-center gap-1">
                    <BookOpen className="w-3.5 h-3.5 text-[#007AFF]" /> Key Coursework
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {edu.coursework.map((course, i) => (
                      <span key={i} className="px-3 py-1 rounded-full bg-[#F5F5F7] dark:bg-white/5 text-[10px] font-mono font-bold text-[#1D1D1F] dark:text-neutral-300 border border-black/5 dark:border-white/5">
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Right Column: Certifications */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="text-xl font-extrabold text-[#1D1D1F] dark:text-white flex items-center gap-2 mb-4">
              <ShieldCheck className="w-5 h-5 text-[#34C759]" />
              <span>Verified Certifications</span>
            </h3>

            <div className="space-y-4">
              {certificationsData.map((cert, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="bento-card p-6 hover:scale-[1.01] transition-all"
                >
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div>
                      <h4 className="font-extrabold text-base text-[#1D1D1F] dark:text-white">{cert.title}</h4>
                      <p className="text-xs font-bold text-[#34C759] mt-0.5">{cert.issuer}</p>
                    </div>
                    <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-[#F5F5F7] dark:bg-white/10 font-bold text-[#86868B] dark:text-neutral-300">
                      {cert.year}
                    </span>
                  </div>

                  <p className="text-xs text-[#86868B] dark:text-neutral-400 font-medium mt-2 leading-relaxed">
                    {cert.description}
                  </p>

                  <div className="mt-3 pt-3 border-t border-black/5 dark:border-white/5 flex items-center gap-1.5 text-[10px] font-extrabold text-[#34C759] uppercase tracking-wider">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Verified Credential</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
