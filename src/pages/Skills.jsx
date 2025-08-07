import React from 'react';
import { motion } from 'framer-motion';

function Skills() {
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

  const SKILLS_LIST = [
    { name: 'React.js', icon: '⚛️', description: 'Building dynamic and interactive UIs.' },
    { name: 'Node.js', icon: '⬢', description: 'Developing scalable server-side applications.' },
    { name: 'Express.js', icon: '⚡', description: 'Creating robust RESTful APIs.' },
    { name: 'MongoDB', icon: '🍃', description: 'Designing NoSQL databases.' },
    { name: 'Java', icon: '☕', description: 'Proficient in backend development and competitive programming.' },
    { name: 'DSA', icon: '🧠', description: 'Strong understanding for efficient problem-solving.' },
    { name: 'Three.js', icon: '✨', description: 'Crafting immersive 3D web graphics.' },
    { name: 'Tailwind CSS', icon: '💨', description: 'Rapidly building modern, responsive designs.' },
    { name: 'Git', icon: '🌳', description: 'Version control and collaborative development.' },
    { name: 'Redux', icon: '🔴', description: 'Managing complex application state.' },
    { name: 'RESTful APIs', icon: '🌐', description: 'Developing and consuming web services.' },
    { name: 'MySQL', icon: '🗄️', description: 'Working with relational databases.' },
    { name: 'Problem Solving', icon: '💡', description: 'Analytical approach to complex challenges.' },
    { name: 'Data Structures', icon: '📊', description: 'Implementing efficient data organization.' },
    { name: 'Algorithms', icon: '🧩', description: 'Designing optimized solutions.' }
  ];

  return (
    <motion.section
      className="container mx-auto px-6 py-20 min-h-screen flex flex-col items-center justify-center relative z-10"
      variants={sectionVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="max-w-4xl text-center mb-12">
        <motion.h2
          className="text-5xl md:text-6xl font-extrabold text-textDark mb-8 relative inline-block group drop-shadow-text-glow font-oxanium"
          variants={itemVariants}
        >
          My Skills
          <span className="block absolute bottom-0 left-1/2 w-0 h-1 bg-accent transform -translate-x-1/2 transition-all duration-300 group-hover:w-full rounded-full shadow-glow-accent"></span>
        </motion.h2>

        <motion.p
          className="text-lg md:text-xl text-textLight leading-relaxed mb-10 drop-shadow-md font-space-mono"
          variants={itemVariants}
        >
          Demonstrating a <span className="text-accent font-semibold">strong command over MERN stack technologies</span>, with excellence in <span className="text-accent font-semibold">Java Data Structures and Algorithms (DSA)</span>. This expertise enables the development of robust, scalable, and high-performance web applications.
        </motion.p>
      </div>

      {/* Skills Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 w-full max-w-6xl">
        {SKILLS_LIST.map((skill, index) => (
          <motion.div
            key={skill.name}
            className="bg-secondary p-4 rounded-xl shadow-card-dark flex flex-col items-center justify-center text-center transition-all duration-300 hover:bg-complementary hover:scale-105 border border-borderSubtle hover:border-accent group relative overflow-hidden"
            variants={itemVariants}
            whileHover={{ y: -5, boxShadow: "0 15px 30px rgba(0,0,0,0.6)" }}
            whileTap={{ scale: 0.95 }}
          >
            {/* Front of the card (visible by default) */}
            <div className="flex flex-col items-center justify-center transition-opacity duration-300 group-hover:opacity-0">
              <span className="text-4xl mb-2">{skill.icon}</span>
              <span className="text-lg font-medium text-textDark font-oxanium">{skill.name}</span>
            </div>

            {/* Back of the card (visible on hover) */}
            <div className="absolute inset-0 flex items-center justify-center p-4 bg-secondary transition-opacity duration-300 opacity-0 group-hover:opacity-100">
              <p className="text-sm text-textLight leading-tight font-space-mono">{skill.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}

export default Skills;
