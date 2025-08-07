import React from 'react';
import { motion } from 'framer-motion';

function Hero({ onExploreClick }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.8,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0, scale: 0.9 },
    visible: {
      y: 0,
      opacity: 1,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 120,
        damping: 15,
      },
    },
  };

  const buttonVariants = {
    initial: { y: 40, opacity: 0 },
    animate: { y: 0, opacity: 1 },
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 10,
      delay: 2.0,
    },
  };

  return (
    <section className="relative w-full h-full flex flex-col items-center justify-center text-center overflow-hidden px-4 sm:px-6">
      {/* Content Overlay */}
      <motion.div
        className="relative z-10 p-4 max-w-6xl mx-auto w-full"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-extrabold text-textDark leading-tight mb-4 drop-shadow-text-glow text-wrap break-words font-oxanium" // Using Oxanium font
          variants={itemVariants}
        >
          Kshitij Pramod Barge
        </motion.h1>
        <motion.p
          className="text-2xl sm:text-3xl md:text-4xl text-accent font-medium mb-10 drop-shadow-text-glow text-wrap font-space-mono" // Using Space Mono font
          variants={itemVariants}
        >
          Front-End Developer | React.js | MERN Stack
        </motion.p>

        <motion.button
          className="bg-accent hover:opacity-90 text-primary font-bold py-4 px-10 rounded-full text-xl md:text-2xl transition-all duration-300 ease-in-out shadow-lg transform hover:scale-105 active:scale-95 flex items-center justify-center mx-auto group border-2 border-transparent hover:border-textDark font-oxanium" // Button text color changed to primary, button border hover to textDark
          variants={buttonVariants}
          initial="initial"
          animate="animate"
          onClick={onExploreClick}
        >
          Explore Portfolio
          <motion.span
            className="ml-3 text-3xl group-hover:translate-y-1 transition-transform duration-300"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
          >
            &#x2193;
          </motion.span>
        </motion.button>
      </motion.div>
    </section>
  );
}

export default Hero;