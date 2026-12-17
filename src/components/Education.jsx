import React from 'react';
import { motion } from 'framer-motion';
import { Award, Building2, Calendar, GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';
import SectionHeader from './SectionHeader';

export default function Education() {
  return (
    <section id="education" className="section-padding">
      <SectionHeader
        badge="Academic Background"
        title="Education"
        subtitle="Strong foundation in computer applications, software engineering, and database systems."
      />

      <div className="relative w-full max-w-[1440px] mx-auto">
        <div
          aria-hidden="true"
          className="absolute left-3 sm:left-6 top-2 bottom-2 w-0.5 bg-gradient-to-b from-cyan-400 via-blue-500 to-purple-500/20"
        />

        <div className="space-y-6 sm:space-y-8">
          {EDUCATION.map((edu, index) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: index * 0.1 }}
              className="relative pl-9 sm:pl-16"
            >
              <div
                aria-hidden="true"
                className="absolute left-[5px] sm:left-[17px] top-6 sm:top-7 w-4 h-4 rounded-full bg-navy-950 border-2 border-cyan-400 shadow-[0_0_14px_rgba(34,211,238,0.85)] z-10"
              />

              <div className="glass-card-hover p-5 sm:p-8 group">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-cyan-400/25 flex items-center justify-center text-cyan-300 shrink-0 group-hover:scale-110 transition-transform">
                      <GraduationCap className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                        {edu.degree}
                      </h3>
                      <p className="text-base text-slate-200 font-medium mt-1">
                        {edu.college}
                      </p>
                      <p className="inline-flex items-center gap-1.5 text-sm text-slate-400 mt-1">
                        <Building2 className="w-3.5 h-3.5 text-purple-400" />
                        <span>{edu.university}</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between sm:justify-start gap-2.5 shrink-0">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono bg-slate-800/80 border border-white/10 text-slate-300">
                      <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                      {edu.duration}
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-mono font-semibold bg-cyan-500/15 border border-cyan-400/35 text-cyan-300">
                      <Award className="w-3.5 h-3.5" />
                      Percentage: {edu.percentage}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
