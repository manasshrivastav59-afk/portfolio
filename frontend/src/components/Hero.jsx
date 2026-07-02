import React, { useState, useEffect } from 'react';
import { Download, ChevronDown, Mail, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import VoiceIntro from './VoiceIntro';

const Hero = () => {
  const [typedText, setTypedText] = useState('');
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const roles = [
    'B.Tech 2nd Year Student',
    'Python Developer',
    'AI Enthusiast',
    'Web Developer',
    'Future AI Engineer'
  ];

  // Typing Effect
  useEffect(() => {
    const currentRole = roles[roleIndex];
    let timer;

    if (isDeleting) {
      timer = setTimeout(() => {
        setTypedText(currentRole.substring(0, charIndex - 1));
        setCharIndex((prev) => prev - 1);
      }, 50);
    } else {
      timer = setTimeout(() => {
        setTypedText(currentRole.substring(0, charIndex + 1));
        setCharIndex((prev) => prev + 1);
      }, 100);
    }

    if (!isDeleting && charIndex === currentRole.length) {
      // Pause at full text
      timer = setTimeout(() => setIsDeleting(true), 1500);
    } else if (isDeleting && charIndex === 0) {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, roleIndex]);

  // Mouse Glow coordinate tracker
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleScrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden">
      {/* Dynamic Cursor Glowing Backdrop Aura */}
      <div 
        className="absolute w-[400px] h-[400px] rounded-full bg-cyanGlow/5 blur-[100px] pointer-events-none transition-all duration-300 -z-20 hidden md:block"
        style={{
          left: `${mousePos.x - 200}px`,
          top: `${mousePos.y - 200}px`,
          position: 'fixed'
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center py-8">
        
        {/* Left Side Info */}
        <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="px-4 py-1.5 rounded-full border border-cyanGlow/30 bg-cyanGlow/5 text-cyanGlow text-xs font-mono tracking-widest uppercase"
          >
            Welcome to the Future
          </motion.div>

          <div className="space-y-2">
            <motion.h3 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="text-xl md:text-2xl font-mono text-gray-400"
            >
              Hi, I'm
            </motion.h3>
            <motion.h1
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight"
            >
              <span className="text-white">MANAS </span>
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyanGlow via-blueGlow to-indigo-500 neon-text-cyan">
                SHRIVASTAV
              </span>
            </motion.h1>
          </div>

          {/* Typing Role */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="h-8 flex items-center"
          >
            <span className="text-xl md:text-2xl font-bold font-mono text-gray-300">
              {typedText}
            </span>
            <span className="inline-block w-1.5 h-6 bg-cyanGlow ml-1 animate-pulse" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="text-gray-400 dark:text-gray-300 max-w-xl text-base md:text-lg leading-relaxed font-sans"
          >
            I am a B.Tech 2nd Year Computer Science student designing intelligent software systems, automating workflows, and building modern, animated, full-stack applications.
          </motion.p>

          {/* Voice Speech Assistant widget */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6, duration: 0.5 }}
          >
            <VoiceIntro />
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.5 }}
            className="flex flex-wrap gap-4 pt-4 w-full"
          >
            <button
              onClick={() => handleScrollTo('projects')}
              className="px-6 py-3 rounded-full bg-gradient-to-r from-cyanGlow to-blueGlow text-white font-semibold flex items-center gap-2 hover:shadow-[0_0_20px_#D4AF37] transform hover:-translate-y-0.5 transition-all duration-300"
            >
              View Projects <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => handleScrollTo('contact')}
              className="px-6 py-3 rounded-full border border-white/20 hover:border-cyanGlow/50 hover:bg-white/5 text-white font-semibold flex items-center gap-2 transform hover:-translate-y-0.5 transition-all duration-300"
            >
              Contact Me <Mail className="w-4 h-4" />
            </button>
            <a
              href="/profile.jpeg" // Link directly to download or show image
              download="Manas_Shrivastav_Profile.jpeg"
              className="px-6 py-3 rounded-full border border-cyanGlow/30 bg-cyanGlow/5 hover:bg-cyanGlow/10 text-cyanGlow font-semibold flex items-center gap-2 hover:shadow-[0_0_15px_rgba(212,175,55,0.2)] transform hover:-translate-y-0.5 transition-all duration-300"
            >
              Download Profile <Download className="w-4 h-4" />
            </a>
          </motion.div>
        </div>

        {/* Right Side Glowing Photo Frame */}
        <div className="lg:col-span-5 flex justify-center items-center relative">
          
          {/* Animated Background Rings */}
          <div className="absolute w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-full border border-cyanGlow/20 animate-pulse-slow" />
          <div className="absolute w-[300px] h-[300px] sm:w-[340px] sm:h-[340px] md:w-[420px] md:h-[420px] rounded-full border border-dashed border-blueGlow/10 animate-spin" style={{ animationDuration: '24s' }} />

          {/* Tech bubble floaters */}
          <div className="absolute -top-4 -left-4 w-12 h-12 rounded-2xl bg-navyLight/80 border border-cyanGlow/20 shadow-[0_0_15px_rgba(212,175,55,0.15)] flex items-center justify-center animate-float-slow">
            <span className="text-cyanGlow font-bold text-sm">Py</span>
          </div>
          <div className="absolute top-1/2 -right-8 w-14 h-14 rounded-full bg-navyLight/80 border border-blueGlow/20 shadow-[0_0_15px_rgba(224,122,95,0.15)] flex items-center justify-center animate-float-slow" style={{ animationDelay: '2s' }}>
            <span className="text-blue-400 font-bold text-sm">React</span>
          </div>
          <div className="absolute -bottom-2 left-8 w-12 h-12 rounded-xl bg-navyLight/80 border border-indigo-500/20 shadow-[0_0_15px_rgba(99,102,241,0.15)] flex items-center justify-center animate-float-slow" style={{ animationDelay: '4s' }}>
            <span className="text-indigo-400 font-bold text-xs">AI</span>
          </div>

          {/* Photo Frame Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.7 }}
            className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 rounded-full p-2 bg-gradient-to-tr from-cyanGlow via-blueGlow to-indigo-500 shadow-[0_0_30px_rgba(212,175,55,0.3)]"
          >
            {/* Inner frame */}
            <div className="w-full h-full rounded-full overflow-hidden bg-navyDeep border-4 border-navyDeep">
              <img
                src="/profile.jpeg"
                alt="Manas Shrivastav Profile"
                className="w-full h-full object-cover scale-105 hover:scale-110 transition-transform duration-500"
                onError={(e) => {
                  // Fallback in case of missing public image
                  e.target.onerror = null;
                  e.target.src = "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=800&q=80";
                }}
              />
            </div>

            {/* Glowing border element overlay */}
            <div className="absolute inset-0 rounded-full border border-white/20 animate-pulse" />
          </motion.div>
        </div>
      </div>

      {/* Downward Scroll Indicator */}
      <div 
        onClick={() => handleScrollTo('about')}
        className="absolute bottom-6 flex flex-col items-center cursor-pointer text-gray-400 hover:text-cyanGlow transition-colors duration-300"
      >
        <span className="text-[10px] font-mono tracking-widest uppercase mb-1">Scroll Down</span>
        <ChevronDown className="w-5 h-5 animate-bounce" />
      </div>
    </section>
  );
};

export default Hero;
