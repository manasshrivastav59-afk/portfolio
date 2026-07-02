import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LoadingScreen = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const duration = 2000; // 2 seconds total loading
    const intervalTime = 20;
    const increment = 100 / (duration / intervalTime);

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + increment;
        if (next >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            onComplete();
          }, 400); // Small pause at 100% for impact
          return 100;
        }
        return next;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#02000f] overflow-hidden">
      {/* Tech Grid Background lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(212,175,55,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(212,175,55,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      
      {/* Center glowing orb */}
      <div className="absolute w-[300px] h-[300px] bg-cyanGlow/10 rounded-full blur-[100px] animate-pulse-glow" />

      {/* Main UI Container */}
      <div className="relative flex flex-col items-center max-w-md px-6 text-center">
        {/* Futuristic Scanner Bracket Top */}
        <div className="w-12 h-4 border-t-2 border-l-2 border-cyanGlow/50 self-start mb-6" />

        {/* Pulsing AI Circle */}
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="relative w-24 h-24 mb-8 flex items-center justify-center"
        >
          {/* Outer glowing rings */}
          <div className="absolute inset-0 rounded-full border border-cyanGlow/30 animate-spin" style={{ animationDuration: '6s' }} />
          <div className="absolute inset-2 rounded-full border border-dashed border-blueGlow/50 animate-spin" style={{ animationDuration: '3s', animationDirection: 'reverse' }} />
          
          {/* Inner core */}
          <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-cyanGlow to-blueGlow flex items-center justify-center shadow-[0_0_20px_#D4AF37] animate-pulse">
            <span className="text-white text-xs font-bold tracking-widest">AI</span>
          </div>
        </motion.div>

        {/* Text Area */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-[0.2em] text-white uppercase font-sans neon-text-cyan mb-2">
            MANAS SHRIVASTAV
          </h1>
          <p className="text-xs uppercase tracking-[0.4em] text-cyanGlow/80 font-mono mb-8">
            Initializing AI System...
          </p>
        </motion.div>

        {/* Loading Progress Bar */}
        <div className="w-64 h-1.5 bg-white/5 rounded-full overflow-hidden border border-white/10 relative">
          <motion.div 
            className="h-full bg-gradient-to-r from-cyanGlow to-blueGlow" 
            style={{ width: `${progress}%` }} 
          />
        </div>

        {/* Tech scan status & Percentage */}
        <div className="flex justify-between w-64 mt-2 font-mono text-[10px] text-gray-400">
          <span>SYS_READY: {progress >= 100 ? 'OK' : 'BOOTING'}</span>
          <span className="text-cyanGlow">{Math.round(progress)}%</span>
        </div>

        {/* Futuristic Scanner Bracket Bottom */}
        <div className="w-12 h-4 border-b-2 border-r-2 border-cyanGlow/50 self-end mt-6" />
      </div>
    </div>
  );
};

export default LoadingScreen;
