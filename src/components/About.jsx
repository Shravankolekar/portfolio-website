import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Briefcase, Code2, Cpu, FolderGit2 } from 'lucide-react';
import { ABOUT_CONTENT } from '../data/portfolioData';
import SectionHeader from './SectionHeader';
import TiltCard from './TiltCard';
import { useReducedMotion } from '../hooks/useReducedMotion';

function AnimatedCounter({ value, suffix = '' }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const [displayValue, setDisplayValue] = useState(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isInView || value === null) return;
    if (reducedMotion) {
      setDisplayValue(value);
      return;
    }

    let start = 0;
    const duration = 1200;
    const stepTime = 24;
    const totalSteps = Math.max(Math.floor(duration / stepTime), 1);
    const increment = value / totalSteps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setDisplayValue(value);
        clearInterval(timer);
      } else {
        setDisplayValue(Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [isInView, value, reducedMotion]);

  return (
    <span ref={ref}>
      {displayValue}
      {suffix}
    </span>
  );
}

const STAT_ICONS = {
  projects: FolderGit2,
  'experience-years': Code2,
  roles: Briefcase,
  tech: Cpu,
};

export default function About() {
  return (
    <section id="about" className="section-padding">
      <SectionHeader
        badge="Overview"
        title="About Me"
        subtitle="Building reliable ERPNext workflows, scalable Python backends, and clean web applications."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Bio Card */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-6 glass-card p-6 sm:p-8 lg:p-10 border-white/10"
        >
          <div className="flex items-center gap-3 mb-6">
            <span className="h-2.5 w-2.5 rounded-full bg-cyan-400 shadow-[0_0_10px_#22d3ee]" />
            <span className="font-mono text-xs uppercase tracking-widest text-cyan-300">
              Developer Profile
            </span>
          </div>

          <div className="space-y-4 text-slate-300 text-base sm:text-[1.04rem] leading-relaxed">
            {ABOUT_CONTENT.paragraphs.map((para, index) => (
              <p key={index}>{para}</p>
            ))}
          </div>

          <div className="mt-7 pt-6 border-t border-white/10 flex flex-wrap gap-2.5">
            {['Python', 'Frappe', 'ERPNext', 'Django', 'MariaDB', 'SQL', 'REST APIs'].map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 rounded-full text-xs font-mono bg-blue-500/10 border border-blue-400/25 text-blue-300"
              >
                {tag}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Animated Statistic Cards */}
        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
          {ABOUT_CONTENT.stats.map((stat, index) => {
            const Icon = STAT_ICONS[stat.id] || Code2;
            return (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <TiltCard className="glass-card-hover p-6 h-full flex flex-col justify-between group">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-cyan-400/25 flex items-center justify-center text-cyan-300 group-hover:scale-110 transition-transform">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500">
                      0{index + 1}
                    </span>
                  </div>

                  <div>
                    <div
                      className={`font-display text-3xl sm:text-4xl font-extrabold bg-gradient-to-r ${stat.accent} bg-clip-text text-transparent mb-2`}
                    >
                      {stat.value !== null ? (
                        <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                      ) : (
                        stat.textValue
                      )}
                    </div>
                    <h3 className="text-white font-semibold text-base leading-snug mb-1">
                      {stat.label}
                    </h3>
                    <p className="text-xs text-slate-400">{stat.sublabel}</p>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
