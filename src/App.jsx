import React, { useState, useEffect } from 'react'; // FIXED: Changed '=>' to 'from'
import { AnimatePresence, motion } from 'framer-motion';

// Import your components and pages
import Navbar from './components/Navbar';
import HeroContent from './components/Hero';
import About from './pages/About';
import Skills from './pages/Skills';
import Projects from './pages/Projects';
import Certificates from './pages/Certificates';
import Contact from './pages/Contact';
import Footer from './components/Footer';

// Import the HeroScene 3D Canvas
import HeroScene from './scenes/HeroScene';


function App() {
  const [activeSection, setActiveSection] = useState('hero');

  const handleNavClick = (section) => {
    setActiveSection(section);
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activeSection]);

  const pageVariants = {
    initial: {
      opacity: 0,
      scale: 0.95,
      rotateY: 5,
      transition: { duration: 0.2 }
    },
    in: {
      opacity: 1,
      scale: 1,
      rotateY: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
    out: {
      opacity: 0,
      scale: 0.95,
      rotateY: -5,
      transition: {
        duration: 0.3,
        ease: "easeIn",
      },
    },
  };

  const renderContent = () => {
    switch (activeSection) {
      case 'hero':
        return <HeroContent onExploreClick={() => handleNavClick('about')} />;
      case 'about':
        return <About />;
      case 'skills':
        return <Skills />;
      case 'projects':
        return <Projects />;
      case 'certificates':
        return <Certificates />;
      case 'contact':
        return <Contact />;
      default:
        return <HeroContent onExploreClick={() => handleNavClick('about')} />;
    }
  };

  // Adjusted NAVBAR_HEIGHT_PX to be more dynamic or account for mobile stacking
  // For now, let's add extra padding-top to sections to compensate for fixed navbar
  const FOOTER_HEIGHT_PX = 80;

  return (
    <div className="relative min-h-screen flex flex-col bg-primary">
      {/* Persistent Full-Screen HeroScene Canvas */}
      <div className={`fixed inset-0 z-0 transition-opacity duration-700 ${activeSection === 'hero' ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
        <HeroScene isActive={activeSection === 'hero'} />
      </div>

      {/* Navbar always visible */}
      <Navbar activeSection={activeSection} onNavClick={handleNavClick} />

      {/* Main content area with Framer Motion AnimatePresence */}
      <main className="flex-grow relative z-10 pt-[100px] sm:pt-[80px]"> {/* Added responsive padding-top */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSection}
            variants={pageVariants}
            initial="initial"
            animate="in"
            exit="out"
            className="flex flex-col items-center justify-center w-full"
            style={{ minHeight: `calc(100vh - ${FOOTER_HEIGHT_PX}px - var(--navbar-height, 100px))` }} // Dynamic height for content
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer always visible */}
      <Footer />
    </div>
  );
}

export default App;