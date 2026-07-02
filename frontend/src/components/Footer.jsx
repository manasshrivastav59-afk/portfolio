import React from 'react';
import { Github, Linkedin, Mail, Heart } from 'lucide-react';

const Footer = () => {
  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="relative border-t border-white/5 bg-[#030014]/60 py-12 px-4 sm:px-6 lg:px-8 text-center overflow-hidden">
      {/* Small glow reflection */}
      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-48 h-48 bg-cyanGlow/5 rounded-full blur-[60px] pointer-events-none" />

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        {/* Left: Branding */}
        <div>
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleScrollToTop();
            }}
            className="font-bold tracking-widest text-white hover:text-cyanGlow transition-colors duration-300"
          >
            MANAS.AI
          </a>
          <p className="text-xs text-gray-400 mt-1 font-mono uppercase">
            Future Artificial Intelligence Engineer
          </p>
        </div>

        {/* Center: Heart tagline */}
        <div className="flex items-center gap-1.5 text-sm text-gray-400">
          <span>Made with</span>
          <Heart className="w-4 h-4 text-red-500 fill-current animate-pulse" />
          <span>by</span>
          <span className="font-semibold text-white">Manas Shrivastav</span>
        </div>

        {/* Right: Social icons & copyright */}
        <div className="flex flex-col items-center md:items-end gap-2">
          <div className="flex gap-4">
            <a
              href="https://github.com/manasshrivastav59-afk"
              target="_blank"
              rel="noreferrer"
              className="text-gray-400 hover:text-cyanGlow transition-colors duration-200"
              title="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/manas-shrivastav-8a19313bb?utm_source=share_via&utm_content=profile&utm_medium=member_android"
              target="_blank"
              rel="noreferrer"
              className="text-gray-400 hover:text-cyanGlow transition-colors duration-200"
              title="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="mailto:manashrivastav59@gmail.com"
              className="text-gray-400 hover:text-cyanGlow transition-colors duration-200"
              title="Email"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>
          <span className="text-[10px] text-gray-400 font-mono">
            © 2026 All Rights Reserved
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
