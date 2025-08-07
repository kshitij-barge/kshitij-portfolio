import React from 'react';
import { motion } from 'framer-motion';

function ProjectCard({ project }) {
  // Defensive check: If project is undefined or null, return null to prevent errors
  if (!project) {
    console.error("ProjectCard received an undefined or null project prop.");
    return null;
  }

  return (
    <motion.div
      className="bg-secondary rounded-xl shadow-card-dark overflow-hidden cursor-pointer group flex flex-col h-full border border-borderSubtle hover:border-accent relative"
      whileHover={{
        y: -8,
        boxShadow: "0 0 25px var(--tw-colors-accent), 0 0 40px rgba(255, 127, 0, 0.4), 0 20px 40px rgba(0,0,0,0.8)"
      }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      {/* Project Image */}
      <div className="relative w-full h-48 overflow-hidden flex items-center justify-center">
        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-110 ml-2"
            onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/600x400/2C3E50/E0E0E0?text=Project+Image"; }}
          />
        ) : (
          <div className="w-full h-full bg-secondary flex items-center justify-center text-textDark text-3xl font-bold font-oxanium">
            {project.title ? project.title.charAt(0) : 'P'} {/* Added check for project.title */}
          </div>
        )}
        <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-30 transition-opacity duration-300"></div>
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-2xl font-bold text-textDark mb-2 leading-tight font-oxanium">{project.title}</h3>

        <p className="text-textLight text-base mb-4 line-clamp-3 font-space-mono">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-4 mt-auto">
          {project.technologies && project.technologies.map((tech, index) => ( // Added check for project.technologies
            <span
              key={index}
              className="bg-complementary text-accent text-xs font-medium px-2.5 py-0.5 rounded-full shadow-sm border border-borderSubtle font-space-mono"
            >
              #{tech}
            </span>
          ))}
        </div>

        <div className="flex justify-start gap-4 pt-4 border-t border-borderSubtle">
          {project.liveLink && (
            <a
              href={project.liveLink}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-accent hover:opacity-90 text-primary font-semibold py-2 px-4 rounded-md transition-all duration-300 text-sm shadow-md hover:shadow-lg font-oxanium"
            >
              View Live
            </a>
          )}
          {project.githubLink && (
            <a
              href={project.githubLink}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-complementary hover:bg-secondary text-textLight font-semibold py-2 px-4 rounded-md transition-colors duration-300 text-sm shadow-md hover:shadow-lg font-oxanium"
            >
              GitHub
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default ProjectCard;