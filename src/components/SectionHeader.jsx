import React from 'react';
import { motion } from 'framer-motion';

export default function SectionHeader({ badge, title, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55 }}
      className="text-center max-w-2xl mx-auto mb-10 sm:mb-14 lg:mb-16"
    >
      {badge && (
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-mono font-semibold uppercase tracking-widest text-cyan-300 bg-cyan-500/10 border border-cyan-400/25 mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
          {badge}
        </span>
      )}
      <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight text-white mb-4">
        <span className="gradient-text">{title}</span>
      </h2>
      {subtitle && <p className="text-slate-400 text-base sm:text-lg leading-relaxed">{subtitle}</p>}
      <div className="mt-5 mx-auto w-20 h-1 rounded-full bg-gradient-to-r from-blue-500 via-cyan-400 to-purple-500" />
    </motion.div>
  );
}
