import React, { useState } from 'react';
import { ExternalLink, Github, Sparkles, BookOpen, Layers, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Custom 3D Tilt Card Wrapper Component
const TiltCard = ({ children, className = '', isFeatured = false, onClick }) => {
  const [coords, setCoords] = useState({ rotateX: 0, rotateY: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left; //x position within the element.
    const y = e.clientY - rect.top;  //y position within the element.
    
    // Calculate rotation angles based on cursor offset from card center
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = -(y - centerY) / 12; // cap rotation
    const rotateY = (x - centerX) / 12;

    setCoords({ rotateX, rotateY });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setCoords({ rotateX: 0, rotateY: 0 });
  };

  return (
    <div
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      className={`transition-transform duration-200 ease-out cursor-pointer ${className}`}
      style={{
        transform: isHovered 
          ? `perspective(1000px) rotateX(${coords.rotateX}deg) rotateY(${coords.rotateY}deg) scale3d(1.02, 1.02, 1.02)` 
          : 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
        transformStyle: 'preserve-3d'
      }}
    >
      <div 
        className={`w-full h-full ${
          isFeatured 
            ? 'glass-card border border-cyanGlow/30 shadow-[0_0_20px_rgba(212,175,55,0.15)]' 
            : 'glass-card border border-white/5'
        } rounded-3xl overflow-hidden p-6 flex flex-col justify-between`}
        style={{ transform: 'translateZ(20px)' }}
      >
        {children}
      </div>
    </div>
  );
};

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  const projectsData = [
    {
      id: 1,
      title: "Jana AI — Personal Life AI Assistant",
      tagline: "Featured Project",
      isFeatured: true,
      description: "Jana AI is my personal voice-enabled AI assistant designed to make everyday life easier. It understands voice commands, responds naturally, performs smart tasks, and acts as an intelligent digital companion. Inspired by modern conversational AI, it provides interactive vocal responses and digital automation.",
      keyFeatures: [
        "Natural voice conversation with active speech recognition",
        "Text-to-Speech vocal output using custom synthesizers",
        "Web and system automation (open websites, search Google, search Wikipedia)",
        "Media player features (play music, fetch current date/time)",
        "OpenAI API integrations for natural, human-like answers",
        "Personalized user interaction with customized templates",
        "Future support for animated avatar with lip-sync and facial expressions",
        "Future smart home integration & continuous offline learning"
      ],
      technologies: ["Python", "SpeechRecognition", "pyttsx3", "Wikipedia API", "OpenAI API", "JavaScript", "Node.js"],
      githubLink: "https://github.com/manas-shrivastav/jana-ai",
      liveDemoLink: "https://jana-ai-demo.netlify.app",
      image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 2,
      title: "Personalized Learning Path Gen",
      tagline: "RAG + LLMs System",
      isFeatured: false,
      description: "Developed an AI system that generates personalized learning paths using Retrieval-Augmented Generation (RAG) and Large Language Models to recommend educational resources based on students' needs.",
      keyFeatures: [
        "Vector database integration for retrieval of textbooks & learning content",
        "Custom roadmap planner layout based on students' target skills",
        "Integration with open-source LLMs (Llama-3/Mistral)",
        "Real-time evaluation quiz triggers to refine roadmaps dynamically"
      ],
      technologies: ["Python", "LangChain", "ChromaDB", "HuggingFace", "Streamlit"],
      githubLink: "https://github.com/manas-shrivastav/rag-learning-path",
      liveDemoLink: "",
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 3,
      title: "Multimedia AI Emergency Triage",
      tagline: "Healthcare AI",
      isFeatured: false,
      description: "Developed an AI-powered healthcare system that analyzes multimedia data (text, images, and audio) to prioritize emergency patients for faster and more accurate decision-making.",
      keyFeatures: [
        "Multi-modal input handling (patient audio transcript, symptoms, injury photo)",
        "Prioritization sorting algorithm classifying emergency severity levels",
        "High-performance medical-BERT text analyzer",
        "Responsive emergency dashboard interface for doctor review alerts"
      ],
      technologies: ["Python", "PyTorch", "OpenCV", "FastAPI", "React.js"],
      githubLink: "https://github.com/manas-shrivastav/ai-emergency-triage",
      liveDemoLink: "",
      image: "https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 4,
      title: "Student Aadhaar & DBT Awareness",
      tagline: "Educational Project",
      isFeatured: false,
      description: "Created awareness content explaining the difference between Aadhaar Linked Accounts and Direct Benefit Transfer (DBT) and educated students about Aadhaar-seeded bank accounts.",
      keyFeatures: [
        "Interactive informational matrices mapping UIDAI procedures",
        "Account mapping status checker form emulator",
        "Public education outreach deck content detailing government subsidy protocols",
        "Simplified multi-lingual PDF manuals ready for student download"
      ],
      technologies: ["HTML5", "CSS3", "JavaScript", "Python (Status Scraper)"],
      githubLink: "https://github.com/manas-shrivastav/dbt-awareness",
      liveDemoLink: "https://dbt-awareness.netlify.app",
      image: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&w=800&q=80"
    }
  ];

  return (
    <section id="projects" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
      {/* Decorative glows */}
      <div className="absolute right-1/4 top-1/2 w-96 h-96 bg-cyanGlow/5 rounded-full blur-[150px] -z-10" />

      {/* Section Header */}
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white inline-flex items-center gap-3">
          <span className="w-12 h-[2px] bg-cyanGlow"></span>
          PROJECTS
          <span className="w-12 h-[2px] bg-cyanGlow"></span>
        </h2>
        <p className="text-gray-400 font-mono text-xs mt-2 uppercase tracking-[0.3em]">
          Engineered smart solutions & AI platforms
        </p>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
        {projectsData.map((project, idx) => {
          const delayClass = idx % 3 === 0 
            ? "animate-float" 
            : idx % 3 === 1 
              ? "animate-float-delayed-1" 
              : "animate-float-delayed-2";
          return (
            <TiltCard
              key={project.id}
              isFeatured={project.isFeatured}
              onClick={() => setSelectedProject(project)}
              className={`${project.isFeatured ? "md:col-span-2 md:h-[450px]" : "h-[380px]"} ${delayClass}`}
            >
            {project.isFeatured ? (
              // Featured Layout (Horizontal flex on larger displays)
              <div className="flex flex-col lg:flex-row gap-6 h-full items-center justify-between">
                {/* Visual Cover */}
                <div className="w-full lg:w-1/2 h-48 lg:h-full rounded-2xl overflow-hidden relative">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 px-3 py-1 bg-cyanGlow text-black text-xs font-mono font-bold uppercase rounded-full shadow-[0_0_10px_#D4AF37]">
                    {project.tagline}
                  </div>
                </div>
                
                {/* Details Content */}
                <div className="w-full lg:w-1/2 flex flex-col justify-between h-full py-2 space-y-4 text-left">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Sparkles className="w-4 h-4 text-cyanGlow animate-pulse" />
                      <span className="text-cyanGlow text-xs font-mono tracking-widest uppercase">Featured Product</span>
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-white hover:text-cyanGlow transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="text-sm text-gray-300 mt-3 line-clamp-3">
                      {project.description}
                    </p>
                  </div>

                  {/* Badges */}
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.slice(0, 5).map((tech, tIdx) => (
                      <span key={tIdx} className="px-2.5 py-1 bg-white/5 border border-white/10 rounded-lg text-xs text-gray-300 font-mono">
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 5 && (
                      <span className="px-2.5 py-1 bg-cyanGlow/10 border border-cyanGlow/20 rounded-lg text-xs text-cyanGlow font-mono">
                        +{project.technologies.length - 5} More
                      </span>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex gap-4">
                    {project.githubLink && (
                      <a
                        href={project.githubLink}
                        onClick={(e) => e.stopPropagation()}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 hover:text-cyanGlow text-gray-300 transition-all duration-200"
                        title="GitHub Code"
                      >
                        <Github className="w-5 h-5" />
                      </a>
                    )}
                    {project.liveDemoLink && (
                      <a
                        href={project.liveDemoLink}
                        onClick={(e) => e.stopPropagation()}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 hover:text-cyanGlow text-gray-300 transition-all duration-200"
                        title="Live Demo"
                      >
                        <ExternalLink className="w-5 h-5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              // Standard Card Layout
              <div className="flex flex-col justify-between h-full text-left">
                <div>
                  <div className="w-full h-36 rounded-xl overflow-hidden relative mb-4">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-2 left-2 px-2.5 py-0.5 bg-blue-600 text-white text-[10px] font-mono rounded-full">
                      {project.tagline}
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-white line-clamp-1 hover:text-cyanGlow transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-xs text-gray-400 mt-2 line-clamp-2">
                    {project.description}
                  </p>
                </div>

                <div className="space-y-4 pt-4">
                  {/* Badges */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 3).map((tech, tIdx) => (
                      <span key={tIdx} className="px-2 py-0.5 bg-white/5 border border-white/10 rounded-md text-[10px] text-gray-300 font-mono">
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="px-2 py-0.5 bg-white/5 border border-white/10 rounded-md text-[10px] text-cyanGlow font-mono">
                        +{project.technologies.length - 3}
                      </span>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex justify-end items-center">
                    <div className="flex gap-2">
                      {project.githubLink && (
                        <a
                          href={project.githubLink}
                          onClick={(e) => e.stopPropagation()}
                          target="_blank"
                          rel="noreferrer"
                          className="p-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/5 hover:text-cyanGlow text-gray-400 transition-all duration-200"
                          title="GitHub Source"
                        >
                          <Github className="w-4 h-4" />
                        </a>
                      )}
                      {project.liveDemoLink && (
                        <a
                          href={project.liveDemoLink}
                          onClick={(e) => e.stopPropagation()}
                          target="_blank"
                          rel="noreferrer"
                          className="p-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/5 hover:text-cyanGlow text-gray-400 transition-all duration-200"
                          title="Live Demo"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </TiltCard>
        );})}
      </div>

      {/* Details Popup Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop blur overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-[#02000f]/80 backdrop-blur-md"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-2xl bg-[#0b0c24]/90 border border-cyanGlow/30 rounded-3xl overflow-hidden p-6 sm:p-8 max-h-[85vh] overflow-y-auto shadow-[0_0_30px_rgba(212,175,55,0.2)] z-10 text-left"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 transition-all duration-200"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-6">
                <div>
                  <span className="text-cyanGlow text-xs font-mono tracking-widest uppercase">{selectedProject.tagline}</span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                    {selectedProject.title}
                  </h3>
                </div>

                <div className="w-full h-48 sm:h-64 rounded-2xl overflow-hidden">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div>
                  <h4 className="text-sm font-semibold uppercase text-cyanGlow tracking-wider font-mono mb-2">Description</h4>
                  <p className="text-gray-300 text-sm leading-relaxed">{selectedProject.description}</p>
                </div>

                <div>
                  <h4 className="text-sm font-semibold uppercase text-cyanGlow tracking-wider font-mono mb-2">Key Features</h4>
                  <ul className="space-y-1.5">
                    {selectedProject.keyFeatures.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start text-xs text-gray-400">
                        <span className="text-cyanGlow mr-2 font-mono">•</span>
                        {feat}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-sm font-semibold uppercase text-cyanGlow tracking-wider font-mono mb-2">Technologies Used</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.technologies.map((tech, tIdx) => (
                      <span key={tIdx} className="px-2.5 py-1 bg-white/5 border border-white/10 rounded-lg text-xs text-gray-300 font-mono">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Modal Buttons */}
                <div className="flex gap-4 pt-4 border-t border-white/5">
                  {selectedProject.githubLink && (
                    <a
                      href={selectedProject.githubLink}
                      target="_blank"
                      rel="noreferrer"
                      className="px-6 py-2.5 rounded-full bg-gradient-to-r from-cyanGlow to-blueGlow text-white text-sm font-semibold flex items-center gap-2 hover:shadow-[0_0_15px_#D4AF37] transition-all duration-300"
                    >
                      <Github className="w-4 h-4" /> View Code on GitHub
                    </a>
                  )}
                  {selectedProject.liveDemoLink && (
                    <a
                      href={selectedProject.liveDemoLink}
                      target="_blank"
                      rel="noreferrer"
                      className="px-6 py-2.5 rounded-full bg-white/5 border border-white/10 hover:border-cyanGlow/50 hover:bg-white/10 text-white text-sm font-semibold flex items-center gap-2 transition-all duration-300"
                    >
                      <ExternalLink className="w-4 h-4" /> Visit Live Demo
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
