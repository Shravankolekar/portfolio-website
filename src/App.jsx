import React from 'react';
import { MotionConfig } from 'framer-motion';
import ThreeBackground from './components/ThreeBackground';
import CustomCursor from './components/CustomCursor';
import MouseSpotlight from './components/MouseSpotlight';
import ScrollProgress from './components/ScrollProgress';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Education from './components/Education';
import Certifications from './components/Certifications';
import SoftSkills from './components/SoftSkills';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-navy-950 text-slate-100 overflow-x-hidden">
        <ThreeBackground />
        <MouseSpotlight />
        <CustomCursor />
        <ScrollProgress />
        <Navbar />

        <main>
          <Hero />
          <About />
          <Experience />
          <Projects />
          <Skills />
          <Education />
          <Certifications />
          <SoftSkills />
          <Contact />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
