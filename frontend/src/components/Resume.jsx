import React from 'react';
import { Download, FileText, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

const Resume = () => {
  return (
    <section id="resume" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
      {/* Glow node background */}
      <div className="absolute right-0 top-1/2 w-72 h-72 bg-blueGlow/5 rounded-full blur-[100px] -z-10" />

      {/* Section Header */}
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white inline-flex items-center gap-3">
          <span className="w-12 h-[2px] bg-cyanGlow"></span>
          CURRICULUM VITAE
          <span className="w-12 h-[2px] bg-cyanGlow"></span>
        </h2>
        <p className="text-gray-400 font-mono text-xs mt-2 uppercase tracking-[0.3em]">
          Verify professional credentials & profile
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Side: Summary & Actions */}
        <div className="lg:col-span-5 text-left space-y-6">
          <div className="flex items-center gap-2 text-cyanGlow">
            <FileText className="w-5 h-5" />
            <span className="font-mono text-xs uppercase tracking-wider">Recruiter Hub</span>
          </div>

          <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
            Looking for a Software Engineering or AI Intern?
          </h3>
          
          <p className="text-gray-300 leading-relaxed text-base font-sans">
            Here is a summary of my profile as a B.Tech Computer Science student. You can read the live preview or download the complete PDF resume for offline review.
          </p>

          <div className="space-y-3">
            {[
              "Strong foundations in Python & Algorithm Design",
              "Hands-on projects with OpenAI APIs & RAG architectures",
              "Passionate member of college developer communities",
              "Fast learner with a 8.2 CGPA track record"
            ].map((text, idx) => (
              <div key={idx} className="flex items-center gap-3 text-sm text-gray-400">
                <CheckCircle2 className="w-4 h-4 text-cyanGlow flex-shrink-0" />
                <span>{text}</span>
              </div>
            ))}
          </div>

          <div className="pt-4">
            <a
              href="/resume.pdf" // Links to the resume PDF
              download="Manas_Shrivastav_Resume.pdf"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-cyanGlow to-blueGlow text-white font-semibold shadow-[0_0_15px_rgba(212,175,55,0.2)] hover:shadow-[0_0_25px_#D4AF37] hover:-translate-y-0.5 transition-all duration-300"
            >
              <Download className="w-5 h-5 animate-bounce" /> Download Resume PDF
            </a>
          </div>
        </div>

        {/* Right Side: Interactive Resume Mockup Preview */}
        <div className="lg:col-span-7 flex justify-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full max-w-xl h-[550px] rounded-3xl bg-[#090b20]/80 border border-white/5 shadow-2xl p-6 sm:p-8 flex flex-col space-y-6 text-left relative overflow-y-auto"
            style={{
              boxShadow: '0 20px 50px rgba(0, 0, 0, 0.5), inset 0 0 20px rgba(255, 255, 255, 0.02)'
            }}
          >
            {/* Top high-tech scanner line */}
            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-cyanGlow to-transparent opacity-60 animate-pulse" />

            {/* Header info */}
            <div className="border-b border-white/10 pb-4 flex flex-col sm:flex-row justify-between sm:items-end gap-2">
              <div>
                <h4 className="text-xl font-extrabold text-white">MANAS SHRIVASTAV</h4>
                <p className="text-xs text-cyanGlow font-mono uppercase tracking-wider">Computer Science & Engineering Student</p>
              </div>
              <div className="font-mono text-[10px] text-gray-400 leading-tight">
                <p>Email: manashrivastav59@gmail.com</p>
                <p>GitHub: github.com/manasshrivastav59-afk</p>
              </div>
            </div>

             {/* Content: Education */}
             <div className="space-y-2">
               <h5 className="text-[11px] font-bold tracking-widest text-cyanGlow uppercase font-mono">1. Education</h5>
               <div className="pl-3 border-l border-cyanGlow/30 space-y-1">
                 <div className="flex justify-between text-xs font-semibold text-white">
                   <span>B.Tech in Computer Science Engineering</span>
                   <span className="font-mono">2025 - 2029</span>
                 </div>
                 <p className="text-[11px] text-gray-400">Arya College of Engineering, Jaipur | CGPA: 8.2</p>
               </div>
               <div className="pl-3 border-l border-cyanGlow/30 space-y-1 pt-1">
                 <div className="flex justify-between text-xs font-semibold text-white">
                   <span>High School / Schooling</span>
                   <span className="font-mono">Completed 2025</span>
                 </div>
                 <p className="text-[11px] text-gray-400">Arya Senior Secondary School | Science Maths</p>
               </div>
             </div>

            {/* Content: Technical Skills */}
            <div className="space-y-2">
              <h5 className="text-[11px] font-bold tracking-widest text-cyanGlow uppercase font-mono">2. Core Skills</h5>
              <div className="grid grid-cols-2 gap-x-6 gap-y-1.5 text-xs text-gray-300 pl-3">
                <div>• Python & C Languages</div>
                <div>• HTML5 / CSS3 / JavaScript</div>
                <div>• Data Structures & Algorithms</div>
                <div>• Retrieval-Augmented Gen (RAG)</div>
                <div>• Git & GitHub Version Control</div>
                <div>• Responsive Web Design</div>
              </div>
            </div>

            {/* Content: Key Projects */}
            <div className="space-y-3">
              <h5 className="text-[11px] font-bold tracking-widest text-cyanGlow uppercase font-mono">3. Academic Projects</h5>
              
              <div className="pl-3 border-l border-cyanGlow/30 space-y-0.5">
                <div className="flex justify-between text-xs font-semibold text-white">
                  <span>Jana AI — Personal Life AI Assistant</span>
                  <span className="font-mono">Python, OpenAI</span>
                </div>
                <p className="text-[10px] text-gray-400">Voice-enabled assistant doing task automation, music, searches, and natural responses.</p>
              </div>

              <div className="pl-3 border-l border-cyanGlow/30 space-y-0.5">
                <div className="flex justify-between text-xs font-semibold text-white">
                  <span>Learning Roadmap Path Generator (RAG)</span>
                  <span className="font-mono">LangChain, LLMs</span>
                </div>
                <p className="text-[10px] text-gray-400">Generates custom roadmaps based on textbooks & students' needs.</p>
              </div>
            </div>

            {/* Content: Certifications */}
            <div className="space-y-2">
              <h5 className="text-[11px] font-bold tracking-widest text-cyanGlow uppercase font-mono">4. Certifications & Ranks</h5>
              <ul className="text-[11px] text-gray-300 pl-3 space-y-1 list-disc list-inside">
                <li>IBM AI Practitioner Credential</li>
                <li>Google Analytics Certified</li>
                <li>Participated in National Level Hackathons</li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Resume;
