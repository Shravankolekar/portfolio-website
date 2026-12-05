import React from 'react';
import { motion } from 'framer-motion';
import { Check, ExternalLink, Layers } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import SectionHeader from './SectionHeader';
import TiltCard from './TiltCard';

export default function Projects() {
  return (
    <section id="projects" className="section-padding">
      <SectionHeader
        badge="Featured Work"
        title="Projects"
        subtitle="Real-world backend and database-driven web applications built with Python, Django, and MySQL."
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {PROJECTS.map((project, index) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: index * 0.12 }}
          >
            <TiltCard className="glass-card-hover h-full flex flex-col group" maxTilt={7}>
              {/* Project Illustration */}
              <div className="relative h-56 sm:h-64 overflow-hidden border-b border-white/10 bg-navy-900">
                <img
                  src={project.image}
                  alt={`${project.title} preview`}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-transparent to-transparent"
                />
                <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-navy-950/80 backdrop-blur-md border border-cyan-400/30 text-cyan-300">
                  <Layers className="w-3.5 h-3.5" />
                  {project.category}
                </span>
              </div>

              {/* Project Content */}
              <div className="p-5 sm:p-7 lg:p-8 flex flex-col flex-1">
                <h3 className="font-display text-2xl font-bold text-white group-hover:text-cyan-300 transition-colors mb-3">
                  {project.title}
                </h3>

                <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-5">
                  {project.description}
                </p>

                <div className="mb-6">
                  <h4 className="text-xs font-mono uppercase tracking-widest text-slate-400 mb-3">
                    Key Features
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {project.features.map((feature) => (
                      <div
                        key={feature}
                        className="flex items-center gap-2 text-xs sm:text-sm text-slate-300"
                      >
                        <Check className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tech Stack & Conditional URL */}
                <div className="mt-auto pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md text-xs font-mono bg-blue-500/10 border border-blue-400/25 text-blue-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {project.projectUrl && (
                    <a
                      href={project.projectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 shadow-lg transition-all"
                    >
                      <span>View Project</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </TiltCard>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
