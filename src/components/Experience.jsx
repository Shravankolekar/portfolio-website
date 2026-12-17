import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2, MapPin } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';
import SectionHeader from './SectionHeader';

export default function Experience() {
  return (
    <section id="experience" className="section-padding">
      <SectionHeader
        badge="Career Journey"
        title="Professional Experience"
        subtitle="Hands-on enterprise ERPNext customization, corporate operations, and full-stack Python development."
      />

      <div className="relative w-full max-w-[1440px] mx-auto">
        {/* Vertical Glowing Timeline Line */}
        <div
          aria-hidden="true"
          className="absolute left-3 sm:left-6 top-2 bottom-2 w-0.5 bg-gradient-to-b from-blue-500 via-cyan-400 to-purple-500/20"
        />

        <div className="space-y-6 sm:space-y-8">
          {EXPERIENCES.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: index * 0.1 }}
              className="relative pl-9 sm:pl-16"
            >
              {/* Timeline Node */}
              <div
                aria-hidden="true"
                className="absolute left-[5px] sm:left-[17px] top-6 sm:top-7 w-4 h-4 rounded-full bg-navy-950 border-2 border-cyan-400 shadow-[0_0_14px_rgba(34,211,238,0.85)] z-10"
              />

              <div className="glass-card-hover p-5 sm:p-8 group">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
                  <div>
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold mb-3 ${
                        index === 0
                          ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-400/30'
                          : 'bg-blue-500/15 text-blue-300 border border-blue-400/30'
                      }`}
                    >
                      <Briefcase className="w-3 h-3" />
                      {exp.badge}
                    </span>

                    <h3 className="font-display text-xl sm:text-2xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                      {exp.position}
                    </h3>
                    <p className="text-base sm:text-lg font-medium text-cyan-300/90 mt-0.5">
                      {exp.company}
                    </p>
                  </div>

                  <div className="flex flex-col sm:items-end gap-1.5 text-xs sm:text-sm text-slate-400 shrink-0">
                    <span className="inline-flex items-center gap-1.5 font-mono text-slate-300">
                      <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                      {exp.duration}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-purple-400" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                {exp.description && (
                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-4">
                    {exp.description}
                  </p>
                )}

                <ul className="space-y-2 mb-5">
                  {exp.responsibilities.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-slate-300 leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {exp.technologies && exp.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-4 border-t border-white/10">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-lg text-xs font-mono bg-slate-800/80 border border-white/10 text-cyan-200 hover:border-cyan-400/40 transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
