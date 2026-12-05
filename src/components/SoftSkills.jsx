import React from 'react';
import { motion } from 'framer-motion';
import {
  Brain,
  Clock,
  MessageSquare,
  Puzzle,
  Target,
  Users,
} from 'lucide-react';
import { SOFT_SKILLS } from '../data/portfolioData';
import SectionHeader from './SectionHeader';

const SOFT_SKILL_ICONS = {
  brain: Brain,
  puzzle: Puzzle,
  target: Target,
  users: Users,
  message: MessageSquare,
  clock: Clock,
};

export default function SoftSkills() {
  return (
    <section id="soft-skills" className="section-padding">
      <SectionHeader
        badge="Professional Strengths"
        title="Soft Skills"
        subtitle="Core interpersonal and analytical qualities that support effective software delivery."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {SOFT_SKILLS.map((skill, index) => {
          const Icon = SOFT_SKILL_ICONS[skill.iconKey] || Brain;
          return (
            <motion.div
              key={skill.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              whileHover={{ y: -5 }}
              className="glass-card-hover p-6 group"
            >
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-purple-500/20 to-cyan-500/20 border border-purple-400/25 flex items-center justify-center text-cyan-300 mb-4 group-hover:scale-110 group-hover:border-cyan-400/50 transition-all">
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="font-display text-lg font-bold text-white group-hover:text-cyan-300 transition-colors mb-2">
                {skill.name}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed">{skill.description}</p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
