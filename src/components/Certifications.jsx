import React from 'react';
import { motion } from 'framer-motion';
import { Award, BadgeCheck, Calendar } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';
import SectionHeader from './SectionHeader';

export default function Certifications() {
  return (
    <section id="certifications" className="section-padding">
      <SectionHeader
        badge="Credentials"
        title="Certifications"
        subtitle="Verified technical training in Python programming and full-stack web application development."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
        {CERTIFICATIONS.map((cert, index) => (
          <motion.div
            key={cert.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ y: -4 }}
            className="glass-card-hover p-6 sm:p-7 flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-400/30 flex items-center justify-center text-cyan-300 group-hover:scale-110 transition-transform">
                  <Award className="w-6 h-6" />
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono bg-emerald-500/10 border border-emerald-400/30 text-emerald-300">
                  <BadgeCheck className="w-3.5 h-3.5" />
                  Certified
                </span>
              </div>

              <h3 className="font-display text-lg sm:text-xl font-bold text-white group-hover:text-cyan-300 transition-colors mb-2">
                {cert.title}
              </h3>

              <p className="text-sm font-medium text-blue-300 mb-3">{cert.issuer}</p>
              <p className="text-sm text-slate-400 leading-relaxed">{cert.focus}</p>
            </div>

            <div className="mt-5 pt-4 border-t border-white/10 flex items-center gap-2 text-xs font-mono text-slate-400">
              <Calendar className="w-3.5 h-3.5 text-cyan-400" />
              <span>{cert.duration}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
