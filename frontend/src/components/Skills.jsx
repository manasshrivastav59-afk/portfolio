import React from 'react';
import { motion } from 'framer-motion';
import { Terminal, Layout, Wrench, Binary } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: "Core Programming & DSA",
      icon: <Terminal className="w-5 h-5 text-cyanGlow" />,
      skills: [
        { name: "Python Programming", level: 90 },
        { name: "Learning DSA with Python", level: 75 },
        { name: "C Programming Language", level: 80 },
        { name: "Problem Solving", level: 85 },
      ]
    },
    {
      title: "Web Development",
      icon: <Layout className="w-5 h-5 text-blue-400" />,
      skills: [
        { name: "HTML5 / CSS3", level: 95 },
        { name: "JavaScript (Learning)", level: 65 },
        { name: "Responsive Web Design", level: 90 },
      ]
    },
    {
      title: "Tools & Productivity",
      icon: <Wrench className="w-5 h-5 text-purple-400" />,
      skills: [
        { name: "Git & GitHub", level: 80 },
        { name: "VS Code Editor", level: 90 },
        { name: "MS Excel & PowerPoint", level: 85 },
      ]
    }
  ];

  return (
    <section id="skills" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
      {/* Decorative blurred backgrounds */}
      <div className="absolute left-1/4 top-1/3 w-80 h-80 bg-purple-500/5 rounded-full blur-[120px] -z-10" />

      {/* Skills Header */}
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white inline-flex items-center gap-3">
          <span className="w-12 h-[2px] bg-cyanGlow"></span>
          TECHNICAL SKILLS
          <span className="w-12 h-[2px] bg-cyanGlow"></span>
        </h2>
        <p className="text-gray-400 font-mono text-xs mt-2 uppercase tracking-[0.3em]">
          Technical competencies & proficiency levels
        </p>
      </div>

      {/* Grid of Categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {skillCategories.map((category, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="p-6 rounded-2xl bg-white/5 border border-white/5 dark:bg-black/20 dark:border-white/5 hover:border-cyanGlow/20 backdrop-blur-sm shadow-xl flex flex-col transition-all duration-300"
          >
            {/* Category Title */}
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/5">
              <div className="w-9 h-9 rounded-xl bg-white/5 flex items-center justify-center border border-white/10">
                {category.icon}
              </div>
              <h3 className="text-lg font-bold text-white tracking-wide">
                {category.title}
              </h3>
            </div>

            {/* List of Skills with Progress Bars */}
            <div className="space-y-6">
              {category.skills.map((skill, sIdx) => (
                <div key={sIdx} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="font-semibold text-gray-300">{skill.name}</span>
                    <span className="font-mono text-cyanGlow text-xs font-semibold">{skill.level}%</span>
                  </div>
                  
                  {/* Progress track */}
                  <div className="w-full h-2 bg-white/5 dark:bg-black/45 rounded-full overflow-hidden border border-white/5">
                    {/* Filling bar */}
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, ease: "easeOut", delay: sIdx * 0.05 }}
                      className="h-full bg-gradient-to-r from-cyanGlow to-blueGlow rounded-full shadow-[0_0_10px_#D4AF37]"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
      
      {/* Dynamic tech-stack tags overlay */}
      <div className="mt-16 flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
        {["Python", "C Language", "HTML5", "CSS3", "JavaScript", "Algorithms", "Git & GitHub", "Visual Studio Code", "Data Analysis", "Vector Databases", "Prompt Engineering"].map((tag, tIdx) => (
          <span 
            key={tIdx}
            className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 dark:bg-black/30 dark:border-white/5 text-gray-400 text-xs font-mono hover:text-cyanGlow hover:border-cyanGlow/30 hover:bg-cyanGlow/5 transition-all duration-300 cursor-default"
          >
            #{tag.toUpperCase()}
          </span>
        ))}
      </div>
    </section>
  );
};

export default Skills;
