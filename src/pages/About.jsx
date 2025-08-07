import React from 'react';
import { motion } from 'framer-motion';

function About() {
  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
        when: "beforeChildren",
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <motion.section
      className="container mx-auto px-6 py-20 min-h-screen flex items-center justify-center relative z-10"
      variants={sectionVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="max-w-4xl text-center">
        <motion.h2
          className="text-5xl md:text-6xl font-extrabold text-textDark mb-8 relative inline-block group drop-shadow-text-glow font-oxanium"
          variants={itemVariants}
        >
          About Me
          <span className="block absolute bottom-0 left-1/2 w-0 h-1 bg-accent transform -translate-x-1/2 transition-all duration-300 group-hover:w-full rounded-full shadow-glow-accent"></span>
        </motion.h2>

        <motion.p
          className="text-lg md:text-xl text-textLight leading-relaxed mb-6 drop-shadow-md font-space-mono"
          variants={itemVariants}
        >
          A dedicated <span className="text-accent font-semibold">Front-End Developer</span> specializing in <span className="text-accent font-semibold">responsive and intuitive user interfaces</span>. Possesses strong expertise in the <span className="text-accent font-semibold">MERN stack</span>, with a particular focus on <span className="text-accent font-semibold">React.js</span>. Also proficient in <span className="text-accent font-semibold">Java for Data Structures & Algorithms</span>, applying these skills to complex problem-solving.
        </motion.p>

        <motion.p
          className="text-lg md:text-xl text-textLight leading-relaxed drop-shadow-md font-space-mono"
          variants={itemVariants}
        >
          Committed to <span className="text-accent font-semibold">continuous learning</span> and integrating the <span className="text-accent font-semibold">latest technologies</span>. Aims to build efficient, scalable applications that deliver excellent user experiences.
        </motion.p>
      </div>
    </motion.section>
  );
}

export default About;
