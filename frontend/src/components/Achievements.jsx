import React from 'react';
import { Trophy, Code, Award, Users, Star } from 'lucide-react';
import { motion } from 'framer-motion';

const Achievements = () => {
  const achievementsData = [
    {
      title: "Academic Excellence — B.Tech CSE",
      detail: "Achieved a stellar CGPA of 8.2 in the second year, maintaining a consistent academic record.",
      icon: <Trophy className="w-5 h-5 text-yellow-400" />,
      date: "2025"
    },
    {
      title: "Senior Secondary Milestone (Class 12)",
      detail: "Scored 82% in Science & Computer Science, establishing a strong foundation in STEM disciplines.",
      icon: <Award className="w-5 h-5 text-cyanGlow" />,
      date: "2024"
    },
    {
      title: "National-Level Hackathons",
      detail: "Participated and solved real-world challenges in highly competitive, multi-day national coding events.",
      icon: <Code className="w-5 h-5 text-purple-400" />,
      date: "2024 - 2025"
    },
    {
      title: "Coding Competitions & Contest Ranks",
      detail: "Ranked among top performers in intra-college coding contests and online algorithmic platforms.",
      icon: <Star className="w-5 h-5 text-pink-500" />,
      date: "Ongoing"
    },
    {
      title: "Technical Club Leadership & Teamwork",
      detail: "Collaborated with peers to organize tech workshops, bootcamps, and hackathons within the college technical clubs.",
      icon: <Users className="w-5 h-5 text-green-400" />,
      date: "2024 - Present"
    }
  ];

  return (
    <section id="achievements" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
      {/* Background glow node */}
      <div className="absolute right-0 bottom-1/3 w-80 h-80 bg-cyanGlow/5 rounded-full blur-[120px] -z-10" />

      {/* Section Header */}
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white inline-flex items-center gap-3">
          <span className="w-12 h-[2px] bg-cyanGlow"></span>
          ACHIEVEMENTS
          <span className="w-12 h-[2px] bg-cyanGlow"></span>
        </h2>
        <p className="text-gray-400 font-mono text-xs mt-2 uppercase tracking-[0.3em]">
          Milestones, honors & contest awards
        </p>
      </div>

      {/* Alternate Side Timeline */}
      <div className="relative max-w-4xl mx-auto">
        {/* Center line (only for md and up) */}
        <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-cyanGlow via-blueGlow to-transparent opacity-30" />

        <div className="space-y-12">
          {achievementsData.map((item, idx) => {
            const isLeft = idx % 2 === 0;
            return (
              <div key={idx} className="relative flex flex-col md:flex-row md:items-center">
                
                {/* Node indicator on center line */}
                <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 w-10 h-10 rounded-full bg-navyDeep border border-cyanGlow/40 shadow-[0_0_10px_rgba(0,240,255,0.3)] items-center justify-center z-10">
                  {item.icon}
                </div>

                {/* Box details container */}
                <div className={`w-full md:w-[45%] ${isLeft ? 'md:mr-auto' : 'md:ml-auto'} text-left`}>
                  <motion.div
                    initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-10%' }}
                    transition={{ duration: 0.5 }}
                    className="p-6 rounded-2xl bg-white/5 border border-white/5 dark:bg-black/20 dark:border-white/5 hover:border-cyanGlow/20 backdrop-blur-sm shadow-xl group transition-all duration-300 relative"
                  >
                    {/* Small tag indicator inside mobile box */}
                    <div className="flex md:hidden items-center gap-2 mb-3">
                      <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center border border-white/10">
                        {item.icon}
                      </div>
                      <span className="text-[10px] font-mono text-cyanGlow/80">{item.date}</span>
                    </div>

                    {/* Date label (desktop) */}
                    <div className="hidden md:block absolute top-6 right-6 font-mono text-[10px] text-cyanGlow/80 px-2 py-0.5 rounded bg-cyanGlow/10">
                      {item.date}
                    </div>

                    <h3 className="text-lg font-bold text-white group-hover:text-cyanGlow transition-colors duration-200 pr-16">
                      {item.title}
                    </h3>
                    
                    <p className="text-sm text-gray-400 mt-3 leading-relaxed">
                      {item.detail}
                    </p>
                  </motion.div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
