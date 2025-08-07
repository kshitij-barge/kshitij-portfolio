import React from 'react';
import { motion } from 'framer-motion';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <motion.footer
      className="w-full bg-primary bg-opacity-70 text-textLight py-6 text-center text-sm mt-auto border-t border-borderSubtle shadow-inner font-space-mono" // Using Space Mono font
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.5, duration: 0.5 }}
    >
      <div className="container mx-auto px-4">
        &copy; {currentYear} Kshitij Barge | Built with <span className="text-accent">React</span> & <span className="text-accent">Three.js</span>
      </div>
    </motion.footer>
  );
}

export default Footer;