import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Mail, Sparkles } from 'lucide-react';
import { FaPython, FaDatabase, FaJsSquare, FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { SiDjango, SiErpnext } from 'react-icons/si';
import { PROFILE } from '../data/portfolioData';
import Hero3DModel from './Hero3DModel';

function useTypingEffect(words, typeSpeed = 85, deleteSpeed = 45, pauseDelay = 1600) {
  const [text, setText] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[wordIndex % words.length];

    let timeout;
    if (!isDeleting && text === currentWord) {
      timeout = setTimeout(() => setIsDeleting(true), pauseDelay);
    } else if (isDeleting && text === '') {
      setIsDeleting(false);
      setWordIndex((prev) => (prev + 1) % words.length);
    } else {
      timeout = setTimeout(
        () => {
          setText((prev) =>
            isDeleting
              ? currentWord.substring(0, prev.length - 1)
              : currentWord.substring(0, prev.length + 1)
          );
        },
        isDeleting ? deleteSpeed : typeSpeed
      );
    }

    return () => clearTimeout(timeout);
  }, [text, isDeleting, wordIndex, words, typeSpeed, deleteSpeed, pauseDelay]);

  return text;
}

const FLOATING_TECH = [
  {
    name: 'Python',
    icon: FaPython,
    color: 'text-blue-400',
    pos: 'top-3 left-2 sm:top-6 sm:left-4',
    delay: 0,
  },
  {
    name: 'Django',
    icon: SiDjango,
    color: 'text-emerald-400',
    pos: 'top-4 right-2 sm:top-8 sm:right-6',
    delay: 0.7,
  },
  {
    name: 'ERPNext',
    icon: SiErpnext,
    color: 'text-cyan-400',
    pos: 'bottom-16 left-0 sm:bottom-20 sm:left-2',
    delay: 1.3,
  },
  {
    name: 'JavaScript',
    icon: FaJsSquare,
    color: 'text-yellow-400',
    pos: 'bottom-4 right-4 sm:bottom-8 sm:right-10',
    delay: 1.9,
  },
  {
    name: 'MariaDB / SQL',
    icon: FaDatabase,
    color: 'text-purple-400',
    pos: 'top-1/2 -right-2 sm:right-0',
    delay: 2.4,
  },
];

export default function Hero() {
  const typedText = useTypingEffect(PROFILE.typingRoles);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-20 pb-12 sm:pt-26 sm:pb-16 lg:pt-28 lg:pb-20 px-4 sm:px-8 lg:px-12 xl:px-16 w-full max-w-[1680px] mx-auto z-10"
    >
      {/* Subtle Ambient Hero Glow */}
      <div
        aria-hidden="true"
        className="absolute top-16 left-1/4 w-96 h-96 bg-blue-600/15 rounded-full blur-[130px] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-10 right-1/4 w-80 h-80 bg-cyan-500/15 rounded-full blur-[130px] pointer-events-none"
      />

      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="lg:col-span-6 text-center lg:text-left"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/25 text-cyan-300 text-xs sm:text-sm font-mono mb-6">
            <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
            <span>Available for Backend &amp; ERPNext Engineering</span>
          </div>

          <h1 className="font-display text-[2rem] sm:text-5xl lg:text-6xl xl:text-[4rem] font-extrabold tracking-tight text-white leading-[1.12] mb-3 sm:mb-4">
            Hi, I&apos;m{' '}
            <span className="gradient-text block sm:inline">Shravan Kolekar</span>
          </h1>

          <p className="text-lg sm:text-xl font-semibold text-slate-200 mb-3">
            {PROFILE.title}
          </p>

          {/* Animated Typing Role */}
          <div className="h-8 sm:h-9 flex items-center justify-center lg:justify-start gap-2 font-mono text-base sm:text-lg text-cyan-300 mb-5">
            <span className="text-purple-400">&gt;</span>
            <span>{typedText}</span>
            <span className="inline-block w-0.5 h-5 bg-cyan-300 animate-pulse" />
          </div>

          <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0 mb-8">
            {PROFILE.heroIntro}
          </p>

          {/* 3 Action Buttons */}
          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center lg:justify-start gap-3 sm:gap-3.5 mb-7 sm:mb-8">
            <button
              type="button"
              onClick={() => scrollToSection('projects')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-blue-600 via-cyan-500 to-purple-600 hover:from-blue-500 hover:via-cyan-400 hover:to-purple-500 shadow-[0_0_24px_rgba(59,130,246,0.4)] hover:shadow-[0_0_32px_rgba(6,182,212,0.6)] hover:-translate-y-0.5 transition-all duration-300"
            >
              <span>Explore My Work</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-slate-100 bg-slate-900/70 backdrop-blur-xl border border-white/15 hover:border-cyan-400/50 hover:text-cyan-300 hover:-translate-y-0.5 transition-all duration-300"
            >
              <Mail className="w-4 h-4" />
              <span>Contact Me</span>
            </button>

            <a
              href={PROFILE.resumePath}
              download={PROFILE.resumeFileName}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-cyan-300 bg-cyan-500/10 border border-cyan-400/30 hover:bg-cyan-500/20 hover:border-cyan-300 hover:-translate-y-0.5 transition-all duration-300"
            >
              <Download className="w-4 h-4" />
              <span>Download Resume</span>
            </a>
          </div>

          {/* Social Links */}
          <div className="flex items-center justify-center lg:justify-start gap-4">
            <span className="text-xs font-mono uppercase tracking-widest text-slate-400">
              Connect:
            </span>
            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="w-10 h-10 rounded-xl bg-slate-900/75 border border-white/10 flex items-center justify-center text-slate-300 hover:text-cyan-300 hover:border-cyan-400/50 hover:shadow-[0_0_16px_rgba(34,211,238,0.3)] transition-all"
            >
              <FaGithub className="w-5 h-5" />
            </a>
            <a
              href={PROFILE.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="w-10 h-10 rounded-xl bg-slate-900/75 border border-white/10 flex items-center justify-center text-slate-300 hover:text-blue-400 hover:border-blue-400/50 hover:shadow-[0_0_16px_rgba(59,130,246,0.3)] transition-all"
            >
              <FaLinkedinIn className="w-5 h-5" />
            </a>
            {/* Mobile Tech Chips (shown below 3D laptop on small phones) */}
            <div className="flex sm:hidden flex-wrap items-center justify-center gap-2 mt-3">
              {FLOATING_TECH.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.name}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-900/85 border border-white/15 text-[11px] font-medium text-slate-200"
                  >
                    <Icon className={`w-3.5 h-3.5 ${item.color}`} />
                    <span>{item.name}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Right 3D Interactive Workstation & Floating Icons */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.15 }}
          className="lg:col-span-6 relative flex items-center justify-center"
        >
          <div className="relative w-full max-w-md lg:max-w-2xl">
            <div
              aria-hidden="true"
              className="absolute inset-6 rounded-full bg-gradient-to-tr from-blue-500/20 via-cyan-400/15 to-purple-500/20 blur-3xl"
            />
            <Hero3DModel />

            {/* Floating Tech Badges */}
            {FLOATING_TECH.map((item) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.name}
                  animate={{ y: [0, -8, 0] }}
                  transition={{
                    duration: 3.8,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: item.delay,
                  }}
                  className={`absolute ${item.pos} hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/85 backdrop-blur-xl border border-white/15 shadow-lg text-xs font-medium text-slate-200 pointer-events-none`}
                >
                  <Icon className={`w-4 h-4 ${item.color}`} />
                  <span>{item.name}</span>
                </motion.div>
              );
            })}
            {/* Mobile Tech Chips (shown below 3D laptop on small phones) */}
            <div className="flex sm:hidden flex-wrap items-center justify-center gap-2 mt-3">
              {FLOATING_TECH.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.name}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-900/85 border border-white/15 text-[11px] font-medium text-slate-200"
                  >
                    <Icon className={`w-3.5 h-3.5 ${item.color}`} />
                    <span>{item.name}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
