import React, { useEffect, useState, useRef } from 'react';
import { BookOpen, Award, Code2, Users } from 'lucide-react';
import { motion, useInView } from 'framer-motion';

// Quick Animated Counter Component
const Counter = ({ target, suffix = '', duration = 1500 }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = parseInt(target);
    if (start === end) return;

    const totalMiliseconds = duration;
    const incrementTime = Math.max(Math.floor(totalMiliseconds / end), 20);
    
    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start === end) {
        clearInterval(timer);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [isInView, target, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
};

const About = () => {
  const education = [
    {
      title: "Bachelor of Technology (B.Tech) in Computer Science Engineering",
      institution: "Arya College of Engineering, Jaipur",
      duration: "2025 – 2029 (Expected)",
      grade: "First Semester CGPA: 8.2 / 10",
      details: "Currently pursuing B.Tech in Computer Science Engineering."
    },
    {
      title: "Senior Secondary Education (Class XII)",
      institution: "Raja Ram Dev Podar Senior Secondary School",
      duration: "Completed: 2025",
      grade: "Percentage: 82%",
      details: "Major in Science & Computer Science."
    },
    {
      title: "Secondary Education (Class X)",
      institution: "Raja Ram Dev Podar Senior Secondary School",
      duration: "Completed: 2023",
      grade: "General Curriculum",
      details: "General subjects with focus on Science and Mathematics."
    }
  ];

  return (
    <section id="about" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
      {/* Decorative blurred background shapes */}
      <div className="absolute right-0 top-1/4 w-72 h-72 bg-blueGlow/10 rounded-full blur-[120px] -z-10" />
      <div className="absolute left-0 bottom-1/4 w-72 h-72 bg-cyanGlow/5 rounded-full blur-[120px] -z-10" />

      {/* About Section Header */}
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white inline-flex items-center gap-3">
          <span className="w-12 h-[2px] bg-cyanGlow"></span>
          ABOUT ME
          <span className="w-12 h-[2px] bg-cyanGlow"></span>
        </h2>
        <p className="text-gray-400 font-mono text-xs mt-2 uppercase tracking-[0.3em]">
          Human profile & educational matrix
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24">
        {/* Profile Image Frame */}
        <div className="lg:col-span-4 flex justify-center">
          <div className="relative group">
            {/* Corner brackets for high-tech camera scanner feel */}
            <div className="absolute -top-3 -left-3 w-6 h-6 border-t-2 border-l-2 border-cyanGlow" />
            <div className="absolute -top-3 -right-3 w-6 h-6 border-t-2 border-r-2 border-cyanGlow" />
            <div className="absolute -bottom-3 -left-3 w-6 h-6 border-b-2 border-l-2 border-cyanGlow" />
            <div className="absolute -bottom-3 -right-3 w-6 h-6 border-b-2 border-r-2 border-cyanGlow" />

            <div className="w-64 h-64 sm:w-72 sm:h-72 bg-navyLight border border-white/10 rounded-2xl overflow-hidden shadow-2xl relative">
              <img
                src="/profile.jpeg"
                alt="Manas Shrivastav"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500 scale-100 hover:scale-105"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=800&q=80";
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#02000f]/80 to-transparent pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Biography text */}
        <div className="lg:col-span-8 flex flex-col justify-center space-y-6 text-left">
          <h3 className="text-2xl font-bold text-white font-sans">
            Hello, World! I am Manas.
          </h3>
          <p className="text-gray-300 text-lg leading-relaxed font-sans">
            I am Manas Shrivastav, a passionate B.Tech 2nd Year Computer Science Engineering student. I enjoy learning new technologies, developing AI applications, designing websites, and solving real-world problems through programming.
          </p>
          <p className="text-gray-400 text-base leading-relaxed font-sans">
            Currently, I am improving my skills in Python, JavaScript, HTML, CSS, Full Stack Development, Artificial Intelligence, and Data Structures & Algorithms using Python. My long-term goal is to become an AI Engineer and create intelligent software that improves people's daily lives.
          </p>

          {/* Key Stats Counter Section */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-6">
            <div className="p-4 rounded-2xl bg-white/5 border border-white/5 dark:bg-black/30 dark:border-white/5 text-center flex flex-col items-center">
              <div className="w-10 h-10 rounded-xl bg-cyanGlow/10 text-cyanGlow flex items-center justify-center mb-3">
                <Code2 className="w-5 h-5" />
              </div>
              <h4 className="text-3xl font-extrabold text-white font-mono">
                <Counter target="4" suffix="+" />
              </h4>
              <p className="text-xs text-gray-400 mt-1 uppercase tracking-wider font-mono">Projects</p>
            </div>
            
            <div className="p-4 rounded-2xl bg-white/5 border border-white/5 dark:bg-black/30 dark:border-white/5 text-center flex flex-col items-center">
              <div className="w-10 h-10 rounded-xl bg-blueGlow/10 text-blue-400 flex items-center justify-center mb-3">
                <Award className="w-5 h-5" />
              </div>
              <h4 className="text-3xl font-extrabold text-white font-mono">
                <Counter target="20" suffix="+" />
              </h4>
              <p className="text-xs text-gray-400 mt-1 uppercase tracking-wider font-mono">Certificates</p>
            </div>

            <div className="p-4 rounded-2xl bg-white/5 border border-white/5 dark:bg-black/30 dark:border-white/5 text-center flex flex-col items-center">
              <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center mb-3">
                <Users className="w-5 h-5" />
              </div>
              <h4 className="text-3xl font-extrabold text-white font-mono">
                <Counter target="10" suffix="+" />
              </h4>
              <p className="text-xs text-gray-400 mt-1 uppercase tracking-wider font-mono">Hackathons</p>
            </div>

            <div className="p-4 rounded-2xl bg-white/5 border border-white/5 dark:bg-black/30 dark:border-white/5 text-center flex flex-col items-center">
              <div className="w-10 h-10 rounded-xl bg-pink-500/10 text-pink-400 flex items-center justify-center mb-3">
                <BookOpen className="w-5 h-5" />
              </div>
              <h4 className="text-3xl font-extrabold text-white font-mono">
                <Counter target="15" suffix="+" />
              </h4>
              <p className="text-xs text-gray-400 mt-1 uppercase tracking-wider font-mono">Technologies</p>
            </div>
          </div>
        </div>
      </div>

      {/* Timeline Section */}
      <div id="education" className="pt-16">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            EDUCATION PATHWAY
          </h2>
          <p className="text-gray-400 font-mono text-xs mt-2 uppercase tracking-[0.2em]">
            Academic checkpoints and history
          </p>
        </div>

        {/* Education Timeline */}
        <div className="relative border-l-2 border-cyanGlow/20 max-w-3xl mx-auto pl-6 sm:pl-8 space-y-12">
          {education.map((edu, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-10%' }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative pl-4 group"
            >
              {/* Outer timeline indicator */}
              <div className="absolute left-[-31px] top-1.5 w-4 h-4 rounded-full bg-cyanGlow border-4 border-navyDeep shadow-[0_0_10px_#D4AF37] transition-all duration-300 group-hover:scale-125" />
              
              {/* Glass container */}
              <div className="p-6 rounded-2xl bg-white/5 border border-white/5 dark:bg-black/20 dark:border-white/5 hover:border-cyanGlow/30 backdrop-blur-sm transition-all duration-300">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                  <h4 className="text-xl font-bold text-white group-hover:text-cyanGlow transition-colors duration-300">
                    {edu.title}
                  </h4>
                  <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-cyanGlow font-mono text-xs w-fit mt-1 sm:mt-0">
                    {edu.duration}
                  </span>
                </div>
                
                <h5 className="text-sm font-semibold text-blueGlow mb-3">
                  {edu.institution}
                </h5>

                <div className="inline-block px-3 py-1 mb-4 rounded bg-cyanGlow/10 text-cyanGlow text-xs font-mono font-semibold">
                  {edu.grade}
                </div>

                <p className="text-sm text-gray-400 leading-relaxed">
                  {edu.details}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
