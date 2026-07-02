import React, { useState, useEffect } from 'react';
import ThreeBackground from './components/ThreeBackground';
import LoadingScreen from './components/LoadingScreen';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Achievements from './components/Achievements';
import Certificates from './components/Certificates';
import LinkedInPosts from './components/LinkedInPosts';
import Resume from './components/Resume';
import Contact from './components/Contact';
import AdminDashboard from './components/AdminDashboard';
import Footer from './components/Footer';

const App = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isAdminView, setIsAdminView] = useState(window.location.hash === '#admin');

  // Sync Dark/Light theme class on document body
  useEffect(() => {
    const root = document.body;
    if (isDarkMode) {
      root.classList.remove('light');
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
      root.classList.add('light');
    }
  }, [isDarkMode]);

  // Listen to hash changes to toggle Admin view
  useEffect(() => {
    const handleHashChange = () => {
      setIsAdminView(window.location.hash === '#admin');
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  const handleLoadingComplete = () => {
    setIsLoading(false);
  };

  return (
    <>
      {isLoading ? (
        <LoadingScreen onComplete={handleLoadingComplete} />
      ) : (
        <div className="relative min-h-screen transition-colors duration-300">
          {/* Custom Glowing Cursor pointers */}
          <CustomCursor />

          {/* Interactive 3D particle background */}
          <ThreeBackground isDarkMode={isDarkMode} />

          {isAdminView ? (
            /* Render Admin operations */
            <div className="relative z-10">
              <Navbar isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
              <AdminDashboard />
              <Footer />
            </div>
          ) : (
            /* Render Portfolio Site layout */
            <div className="relative z-10 flex flex-col min-h-screen">
              {/* Sticky Navbar */}
              <Navbar isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
              
              {/* Main Content Layout Sections */}
              <main className="flex-grow">
                <Hero />
                <About />
                <Skills />
                <Projects />
                <Achievements />
                <Certificates />
                <LinkedInPosts />
                <Resume />
                <Contact />
              </main>

              {/* Footer */}
              <Footer />
            </div>
          )}
        </div>
      )}
    </>
  );
};

export default App;
