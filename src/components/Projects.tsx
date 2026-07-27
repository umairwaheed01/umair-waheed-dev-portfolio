import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  FolderGit2, 
  Github, 
  ExternalLink, 
  ArrowUpRight, 
  Sparkles, 
  Layers, 
  CheckCircle2, 
  Award,
  Zap
} from 'lucide-react';
import { projectsData } from '../data/portfolioData';
import { CaseStudy } from '../types';
import { CaseStudyModal } from './CaseStudyModal';

export const Projects: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeModalProject, setActiveModalProject] = useState<CaseStudy | null>(null);

  const categories = [
    { id: 'all', label: 'All Case Studies' },
    { id: 'Mobile & Cloud', label: 'E-Commerce' },
    { id: 'Artificial Intelligence', label: 'AI & Machine Learning' },
    { id: 'IoT & Hardware', label: 'IoT & Embedded' },
    { id: 'Mobile & Logistics', label: 'Logistics & Delivery' },
    { id: 'Healthcare & Mobile', label: 'Healthcare' },
    { id: 'Finance & Utility', label: 'Finance' }
  ];

  const filteredProjects = selectedCategory === 'all'
    ? projectsData
    : projectsData.filter(p => p.category === selectedCategory);

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-[#F5F5F7] dark:bg-[#0A0A0C]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-bold tracking-widest uppercase text-[#007AFF]"
          >
            Engineering Portfolio Case Studies
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#1D1D1F] dark:text-white mt-2"
          >
            Featured Production Applications
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-[#86868B] dark:text-neutral-400 mt-4 text-base sm:text-lg font-medium leading-relaxed"
          >
            In-depth case studies detailing mobile architecture, IoT protocols, AI response streaming, and measurable impact metrics.
          </motion.p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                selectedCategory === cat.id
                  ? 'bg-[#1D1D1F] dark:bg-white text-white dark:text-black shadow-md'
                  : 'bg-white dark:bg-white/5 border border-black/5 dark:border-white/10 text-[#86868B] dark:text-neutral-400 hover:text-[#1D1D1F] dark:hover:text-white'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Bento Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bento-card overflow-hidden flex flex-col justify-between hover:scale-[1.01] transition-all"
            >
              <div>
                {/* Image Banner */}
                <div className="relative aspect-[16/9] overflow-hidden bg-neutral-900 rounded-t-[32px]">
                  <img
                    src={project.coverImage}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                  {/* Top Badge */}
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-[10px] font-mono font-bold border border-white/20">
                      {project.category}
                    </span>
                    {project.id === 'smart_home_iot' && (
                      <span className="px-3 py-1 rounded-full bg-amber-500 text-black text-[10px] font-bold flex items-center gap-1 shadow-md">
                        <Award className="w-3 h-3" /> Best FYP Thesis
                      </span>
                    )}
                  </div>

                  {/* Title Overlay */}
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <h3 className="text-xl font-extrabold leading-snug">
                      {project.title}
                    </h3>
                    <p className="text-xs text-neutral-300 line-clamp-1 mt-0.5 font-medium">
                      {project.subtitle}
                    </p>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6">
                  {/* Tech Badges */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tags.map((tag, i) => (
                      <span key={i} className="px-3 py-1 rounded-full bg-[#F5F5F7] dark:bg-white/5 text-[10px] font-mono font-bold text-[#1D1D1F] dark:text-neutral-300 border border-black/5 dark:border-white/5">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Short Description */}
                  <p className="text-xs text-[#86868B] dark:text-neutral-400 font-medium leading-relaxed mb-4 line-clamp-3">
                    {project.solution}
                  </p>

                  {/* Impact Results Preview */}
                  <div className="grid grid-cols-3 gap-2 p-3.5 rounded-2xl bg-[#F5F5F7] dark:bg-white/5 mb-4 text-center border border-black/5 dark:border-white/5">
                    {project.results.map((res, i) => (
                      <div key={i}>
                        <p className="text-xs sm:text-sm font-extrabold text-[#007AFF]">{res.value}</p>
                        <p className="text-[9px] text-[#86868B] dark:text-neutral-400 font-semibold truncate">{res.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Footer */}
              <div className="px-6 pb-6 pt-2 border-t border-black/5 dark:border-white/5 flex items-center justify-between gap-2">
                <button
                  onClick={() => setActiveModalProject(project)}
                  className="flex-1 py-3 rounded-2xl bg-[#1D1D1F] dark:bg-white text-white dark:text-black font-bold text-xs hover:opacity-90 transition-all flex items-center justify-center gap-1.5 shadow-sm active:scale-95"
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  <span>Case Study & Demo</span>
                </button>

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="p-3 rounded-2xl bg-[#F5F5F7] dark:bg-white/5 hover:bg-black/5 dark:hover:bg-white/10 text-[#1D1D1F] dark:text-neutral-300 transition-colors"
                    title="View GitHub Code"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                )}
              </div>

            </motion.div>
          ))}
        </div>

        {/* Detailed Modal Trigger */}
        {activeModalProject && (
          <CaseStudyModal
            project={activeModalProject}
            onClose={() => setActiveModalProject(null)}
          />
        )}

      </div>
    </section>
  );
};
