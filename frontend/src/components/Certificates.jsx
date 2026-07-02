import React, { useState } from 'react';
import { Eye, ExternalLink, Award, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Certificates = () => {
  const [selectedCert, setSelectedCert] = useState(null);

  const certificatesData = [
    {
      id: 1,
      title: "AI Practitioner: Ready to Use AI",
      issuer: "IBM",
      issueDate: "June 2025",
      credentialUrl: "https://www.credly.com",
      image: "https://images.unsplash.com/photo-1591453089816-0fbb971b454c?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 2,
      title: "Python for Beginners",
      issuer: "SkillUp by Simplilearn",
      issueDate: "March 2025",
      credentialUrl: "https://www.simplilearn.com",
      image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 3,
      title: "Introduction to Cyber Security",
      issuer: "SkillUp by Simplilearn",
      issueDate: "April 2025",
      credentialUrl: "https://www.simplilearn.com",
      image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 4,
      title: "Google Analytics Certification",
      issuer: "Google",
      issueDate: "February 2025",
      credentialUrl: "https://skillshop.exceedlms.com",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 5,
      title: "National-Level Hackathon Certificate",
      issuer: "College Tech Committee",
      issueDate: "May 2025",
      credentialUrl: "",
      image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 6,
      title: "C Compiler Proficiency Certificate",
      issuer: "IIT Bombay Spoken Tutorial",
      issueDate: "January 2025",
      credentialUrl: "",
      image: "https://images.unsplash.com/photo-1607799279861-4dd421887fb3?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 7,
      title: "Startup Idea pitch Certificate",
      issuer: "E-Cell Arya College",
      issueDate: "December 2024",
      credentialUrl: "",
      image: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 8,
      title: "School Level Coding Certificate",
      issuer: "High School Tech Council",
      issueDate: "November 2022",
      credentialUrl: "",
      image: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?auto=format&fit=crop&w=800&q=80"
    }
  ];

  return (
    <section id="certificates" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
      {/* Background radial highlight */}
      <div className="absolute left-0 bottom-10 w-96 h-96 bg-blueGlow/5 rounded-full blur-[150px] -z-10" />

      {/* Section Header */}
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white inline-flex items-center gap-3">
          <span className="w-12 h-[2px] bg-cyanGlow"></span>
          CERTIFICATIONS
          <span className="w-12 h-[2px] bg-cyanGlow"></span>
        </h2>
        <p className="text-gray-400 font-mono text-xs mt-2 uppercase tracking-[0.3em]">
          Verified accomplishments & licenses
        </p>
      </div>

      {/* Certificates Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {certificatesData.map((cert) => (
          <motion.div
            key={cert.id}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="group relative rounded-2xl bg-white/5 border border-white/5 dark:bg-black/20 dark:border-white/5 hover:border-cyanGlow/30 overflow-hidden shadow-lg hover:shadow-[0_0_15px_rgba(212,175,55,0.15)] flex flex-col justify-between h-[280px] transition-all duration-300"
          >
            {/* Image section with overlay controls */}
            <div className="h-2/3 w-full overflow-hidden relative">
              <img
                src={cert.image}
                alt={cert.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                <button
                  onClick={() => setSelectedCert(cert)}
                  className="p-3 rounded-full bg-cyanGlow/90 text-black hover:bg-white transition-all duration-200"
                  title="Quick View"
                >
                  <Eye className="w-5 h-5" />
                </button>
                {cert.credentialUrl && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="p-3 rounded-full bg-navyDeep text-white hover:text-cyanGlow border border-white/10 transition-all duration-200"
                    title="Verify License"
                  >
                    <ExternalLink className="w-5 h-5" />
                  </a>
                )}
              </div>
            </div>

            {/* Bottom info section */}
            <div className="p-4 flex flex-col justify-between flex-grow text-left">
              <div>
                <h3 className="text-sm font-bold text-white line-clamp-2 leading-tight group-hover:text-cyanGlow transition-colors duration-200">
                  {cert.title}
                </h3>
                <p className="text-[11px] text-gray-400 font-mono mt-1 uppercase">
                  Issued by: {cert.issuer}
                </p>
              </div>
              <span className="text-[10px] text-gray-400/60 font-mono block self-end">
                {cert.issueDate}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Pop Up Detail Modal */}
      <AnimatePresence>
        {selectedCert && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCert(null)}
              className="absolute inset-0 bg-[#02000f]/80 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-xl bg-[#0b0c24]/95 border border-cyanGlow/30 rounded-3xl overflow-hidden p-6 z-10 text-left shadow-[0_0_30px_rgba(212,175,55,0.25)]"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedCert(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 transition-all duration-200"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-4">
                <div className="flex items-center gap-2 text-cyanGlow">
                  <Award className="w-5 h-5 animate-bounce" />
                  <span className="font-mono text-xs uppercase tracking-wider">Credential Verification</span>
                </div>

                <h3 className="text-xl font-extrabold text-white">
                  {selectedCert.title}
                </h3>

                <div className="w-full h-64 sm:h-80 rounded-2xl overflow-hidden border border-white/10 relative">
                  <img
                    src={selectedCert.image}
                    alt={selectedCert.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex justify-between items-center pt-2">
                  <div className="font-mono text-xs text-gray-400">
                    <p>ORGANIZATION: <span className="text-white">{selectedCert.issuer.toUpperCase()}</span></p>
                    <p>ISSUE_DATE: <span className="text-white">{selectedCert.issueDate.toUpperCase()}</span></p>
                  </div>

                  {selectedCert.credentialUrl && (
                    <a
                      href={selectedCert.credentialUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="px-5 py-2 rounded-full bg-gradient-to-r from-cyanGlow to-blueGlow text-white text-xs font-semibold flex items-center gap-1.5 hover:shadow-[0_0_10px_#D4AF37] transition-all duration-300"
                    >
                      Verify License <ExternalLink className="w-3.5 h-3.5" />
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

export default Certificates;
