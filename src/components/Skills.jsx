import React from 'react';
import { motion } from 'framer-motion';
import {
  Bot,
  BarChart3,
  BrainCircuit,
  Code2,
  Database,
  Layers,
  Layout,
  Network,
  Repeat,
  Sparkles,
  Wrench,
} from 'lucide-react';
import {
  FaCss3Alt,
  FaDatabase,
  FaGitAlt,
  FaGithub,
  FaHtml5,
  FaJsSquare,
  FaPython,
} from 'react-icons/fa';
import { SiDjango, SiErpnext, SiFrappe, SiMariadb, SiMysql } from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import SectionHeader from './SectionHeader';

const CATEGORY_ICONS = {
  code: Code2,
  layers: Layers,
  layout: Layout,
  database: Database,
  wrench: Wrench,
  sparkles: Sparkles,
};

const SKILL_ICONS = {
  python: { Icon: FaPython, color: 'text-blue-400' },
  sql: { Icon: FaDatabase, color: 'text-cyan-400' },
  django: { Icon: SiDjango, color: 'text-emerald-400' },
  frappe: { Icon: SiFrappe, color: 'text-sky-400' },
  erpnext: { Icon: SiErpnext, color: 'text-cyan-300' },
  html: { Icon: FaHtml5, color: 'text-orange-400' },
  css: { Icon: FaCss3Alt, color: 'text-blue-400' },
  javascript: { Icon: FaJsSquare, color: 'text-yellow-400' },
  mariadb: { Icon: SiMariadb, color: 'text-cyan-400' },
  mysql: { Icon: SiMysql, color: 'text-sky-300' },
  git: { Icon: FaGitAlt, color: 'text-orange-400' },
  github: { Icon: FaGithub, color: 'text-slate-200' },
  vscode: { Icon: VscVscode, color: 'text-blue-400' },
  api: { Icon: Network, color: 'text-cyan-400' },
  crud: { Icon: Repeat, color: 'text-purple-400' },
  llm: { Icon: Bot, color: 'text-violet-300' },
  datascience: { Icon: BarChart3, color: 'text-blue-300' },
  ml: { Icon: BrainCircuit, color: 'text-cyan-300' },
};

export default function Skills() {
  return (
    <section id="skills" className="section-padding">
      <SectionHeader
        badge="Tech Stack"
        title="Technical Skills"
        subtitle="Core programming languages, ERP frameworks, databases, and engineering tools I work with."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SKILL_CATEGORIES.map((category, index) => {
          const CatIcon = CATEGORY_ICONS[category.iconKey] || Code2;
          return (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className={`glass-card-hover p-6 sm:p-7 group ${category.borderAccent}`}
            >
              <div className="flex items-center gap-3.5 mb-6">
                <div
                  className={`w-11 h-11 rounded-xl bg-gradient-to-br ${category.accent} border border-white/10 flex items-center justify-center text-cyan-300 group-hover:scale-110 transition-transform`}
                >
                  <CatIcon className="w-5 h-5" />
                </div>
                <h3 className="font-display text-lg font-bold text-white">{category.title}</h3>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {category.skills.map((skill) => {
                  const iconData = SKILL_ICONS[skill.iconKey] || {
                    Icon: Code2,
                    color: 'text-cyan-400',
                  };
                  const SkillIcon = iconData.Icon;

                  return (
                    <motion.div
                      key={skill.name}
                      whileHover={{ y: -3, scale: 1.04 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900/80 border border-white/10 hover:border-cyan-400/45 hover:bg-slate-800/85 hover:shadow-[0_0_16px_rgba(6,182,212,0.18)] transition-colors cursor-default"
                    >
                      <SkillIcon className={`w-4 h-4 ${iconData.color}`} />
                      <span className="text-sm font-medium text-slate-200">{skill.name}</span>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
