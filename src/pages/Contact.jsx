import React from 'react';
import { motion } from 'framer-motion';
import ContactForm from '../components/ContactForm';

function Contact() {
  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
        when: "beforeChildren",
        staggerChildren: 0.2,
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
      className="container mx-auto px-6 py-20 min-h-screen flex flex-col items-center justify-center relative z-10"
      variants={sectionVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="max-w-4xl text-center mb-12">
        <motion.h2
          className="text-5xl md:text-6xl font-extrabold text-textDark mb-8 relative inline-block group drop-shadow-text-glow font-oxanium" // Using Oxanium font
          variants={itemVariants}
        >
          Get In Touch
          <span className="block absolute bottom-0 left-1/2 w-0 h-1 bg-accent transform -translate-x-1/2 transition-all duration-300 group-hover:w-full rounded-full shadow-glow-accent"></span>
        </motion.h2>

        <motion.p
          className="text-lg md:text-xl text-textLight leading-relaxed mb-8 drop-shadow-text-glow font-space-mono" // Using Space Mono font
          variants={itemVariants}
        >
          Want to work together or just say hi? Feel free to reach out through the form below or connect with me directly.
        </motion.p>

        <div className="flex flex-col items-center space-y-4 mb-10">
          <motion.a
            href="mailto:kshitijbarge15@gmail.com"
            className="text-xl md:text-2xl text-textDark flex items-center hover:text-accent transition-colors duration-300 group font-space-mono" // Using Space Mono font
            variants={itemVariants}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="text-accent mr-3 text-3xl group-hover:animate-pulse">📧</span> kshitijbarge15@gmail.com
          </motion.a>
          <motion.p className="text-xl md:text-2xl text-textDark flex items-center font-space-mono" variants={itemVariants}>
            <span className="text-accent mr-3 text-3xl">📞</span> +91 9881282981
          </motion.p>
          <motion.a
            href="https://www.linkedin.com/in/kshitijbarge/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xl md:text-2xl text-complementary hover:text-accent transition-colors duration-300 flex items-center font-semibold group font-space-mono" // Using complementary color, Space Mono font
            variants={itemVariants}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="mr-3 group-hover:animate-bounce">
              <svg fill="currentColor" viewBox="0 0 24 24" className="w-8 h-8">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg>
            </span>
            LinkedIn Profile
          </motion.a>
           <motion.a
            href="https://github.com/kshitij-barge" // Your GitHub URL
            target="_blank"
            rel="noopener noreferrer"
            className="text-xl md:text-2xl text-textDark hover:text-accent transition-colors duration-300 flex items-center font-semibold group font-space-mono" // Using Space Mono font
            variants={itemVariants}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="mr-3 group-hover:animate-bounce">
                <svg fill="currentColor" viewBox="0 0 24 24" className="w-8 h-8">
                    <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.499.09.679-.217.679-.481 0-.237-.008-.865-.013-1.702-2.782.602-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.619.069-.608.069-.608 1.004.072 1.531 1.032 1.531 1.032.892 1.529 2.341 1.089 2.91.834.091-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.935 0-1.088.39-1.979 1.029-2.673-.103-.253-.446-1.265.098-2.638 0 0 .84-.268 2.75 1.022A9.607 9.607 0 0112 6.865c.85.004 1.7.116 2.503.385 1.909-1.29 2.747-1.022 2.747-1.022.546 1.373.203 2.385.1 2.638.64.694 1.028 1.585 1.028 2.673 0 3.83-2.339 4.675-4.566 4.925.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.481C21.137 20.198 24 16.442 24 12.017 24 6.484 19.522 2 12 2Z" clipRule="evenodd" />
                </svg>
            </span>
            GitHub Profile
          </motion.a>
        </div>
      </div>

      <ContactForm />
    </motion.section>
  );
}

export default Contact;