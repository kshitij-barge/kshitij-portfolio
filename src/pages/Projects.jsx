import React from 'react';
import { motion } from 'framer-motion';
import ProjectCard from '../components/ProjectCard'; // Ensure this import path is correct

function Projects() {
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

  const projectsData = [
    {
      title: "Sorting Visualizer",
      description: "An interactive web application built with React.js that visualizes various sorting algorithms, allowing users to understand their step-by-step execution and compare their performance.",
      technologies: [
        'React',
        'Algorithms',
        'Data Structures',
        'Visualization',
      ],
      image: "/assets/project-images/sorting.jpeg",
      liveLink: "https://kshitij-barge.github.io/sortingVisualizer/",
      githubLink: "https://github.com/kshitij-barge/sortingVisualizer",
    },
    {
      title: 'Disaster Management System',
      description: 'A web application using EJS where users can report disasters by adding location and images to an authority. The authority can then verify these reports and initiate necessary actions.',
      image: '/assets/project-images/disaster-management.jpeg',
      technologies: ['EJS', 'Node.js', 'Express.js', 'MongoDB', 'Geolocation API'],
      liveLink: 'https://example.com/dms-live',
      githubLink: 'https://github.com/kshitijbarge/disaster-management-system',
    },
    {
      title: 'Airbnb Clone',
      description: 'A full-stack Airbnb clone developed during a web development course at Apna College. Features property listings, user authentication, and booking functionalities (no React used).',
      image: '/assets/project-images/airbnb-clone.jpeg',
      technologies: ['EJS', 'Node.js', 'Express.js', 'MongoDB', 'Authentication'],
      liveLink: 'https://example.com/airbnb-clone-live',
      githubLink: 'https://github.com/kshitijbarge/airbnb-clone',
    },
    {
      title: 'Personal Portfolio (This One!)',
      description: 'An interactive and visually stunning personal portfolio website showcasing my skills in React, Three.js, and modern web development practices. Features 3D backgrounds and animations.',
      image: "/assets/project-images/portfolio.jpeg",
      technologies: ['React', 'Three.js', 'Framer Motion', '@react-three/fiber', '@react-three/drei', 'Tailwind CSS'],
      liveLink: 'https://kshitijbarge.dev',
      githubLink: 'https://github.com/kshitijbarge/kshitij-portfolio',
    },
    {
      title: 'Weather Forecast App',
      description: 'A React-based app providing real-time weather forecasts. Users can search by city, powered by a weather API.',
      image: '/assets/project-images/weatherApp.jpeg', // Corrected image path as per your last confirmation
      technologies: ['React', 'API Integration', 'JavaScript', 'CSS'],
      liveLink: 'https://kshitij-barge.github.io/React-projects/',
      githubLink: 'https://github.com/kshitij-barge/Weather-App',
    },
    {
      title: 'URL Shortener',
      description: 'A web service built using EJS that shortens long URLs into concise, shareable links, with functionalities for tracking clicks.',
      image: '/assets/project-images/url-shortener.jpeg',
      technologies: ['EJS', 'Node.js', 'Express.js', 'MongoDB'],
      liveLink: 'https://example.com/url-shortener-live',
      githubLink: 'https://github.com/kshitij-barge/URL-Shortner',
    },
  ];

  return (
    <motion.section
      className="container mx-auto px-6 py-20 min-h-screen flex flex-col items-center relative z-10"
      variants={sectionVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="max-w-4xl text-center mb-12">
        <motion.h2
          className="text-5xl md:text-6xl font-extrabold text-textDark mb-8 relative inline-block group drop-shadow-text-glow font-oxanium"
          variants={itemVariants}
        >
          My Projects
          <span className="block absolute bottom-0 left-1/2 w-0 h-1 bg-accent transform -translate-x-1/2 transition-all duration-300 group-hover:w-full rounded-full shadow-glow-accent"></span>
        </motion.h2>

        <motion.p
          className="text-lg md:text-xl text-textLight leading-relaxed mb-10 drop-shadow-md font-space-mono"
          variants={itemVariants}
        >
          Explore a selection of my work, demonstrating my skills in various technologies and my approach to solving real-world challenges. Each project reflects my dedication to building robust and intuitive applications.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-6xl">
        {projectsData.map((project, index) => (
          <motion.div key={index} variants={itemVariants}>
            <ProjectCard project={project} /> {/* Ensure project prop is passed here */}
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}

export default Projects;