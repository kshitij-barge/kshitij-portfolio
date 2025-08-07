import React from 'react';
import { motion } from 'framer-motion';

function Navbar({ activeSection, onNavClick }) {
  const navItems = [
    { name: 'About', id: 'about' },
    { name: 'Skills', id: 'skills' },
    { name: 'Projects', id: 'projects' },
    { name: 'Certificates', id: 'certificates' },
    { name: 'Contact', id: 'contact' },
  ];

  return (
    <motion.nav
      className="fixed top-0 left-0 w-full bg-primary bg-opacity-70 backdrop-blur-md z-50 shadow-xl py-4 px-6 flex flex-col sm:flex-row sm:justify-between items-center border-b border-borderSubtle"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 120, damping: 14, delay: 0.2 }}
    >
      {/* Logo / Name - Centered on mobile */}
      <motion.div
        className="text-textDark text-3xl font-bold cursor-pointer hover:text-accent transition-colors duration-300 tracking-widest flex-shrink-0 text-center w-full sm:w-auto mb-2 sm:mb-0 font-oxanium"
        onClick={() => onNavClick('hero')}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        KSHITIJ
      </motion.div>

      {/* Navigation Links - Centered and wrapped below logo on mobile */}
      <ul className="flex flex-row flex-wrap justify-center space-x-4 sm:space-x-8 overflow-hidden w-full sm:w-auto">
        {navItems.map((item) => (
          <li key={item.id} className="flex-shrink-0">
            <motion.a
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                onNavClick(item.id);
              }}
              className={`relative text-lg font-medium transition-all duration-300 px-3 py-2 rounded-lg whitespace-nowrap font-space-mono
                ${activeSection === item.id ? 'text-accent font-semibold' : 'text-textLight hover:text-textDark hover:bg-secondary'}
              `}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {item.name}
              {/* Removed: Active link indicator (orange underline) */}
            </motion.a>
          </li>
        ))}
      </ul>
    </motion.nav>
  );
}

export default Navbar;