import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';

function CertificateCard({ certificate, onShowFullCertificate }) {
  const hoverTimeoutRef = useRef(null);
  const animationFrameRef = useRef(null);
  const startTimeRef = useRef(null);
  const [progress, setProgress] = useState(0); // 0 to 100 for progress

  const HOVER_DURATION = 3000; // 3 seconds in milliseconds

  const animateProgress = (currentTime) => {
    if (!startTimeRef.current) startTimeRef.current = currentTime;
    const elapsedTime = currentTime - startTimeRef.current;
    const newProgress = Math.min((elapsedTime / HOVER_DURATION) * 100, 100);
    setProgress(newProgress);

    if (newProgress < 100) {
      animationFrameRef.current = requestAnimationFrame(animateProgress);
    }
  };

  const handleMouseEnter = () => {
    startTimeRef.current = null; // Reset start time
    setProgress(0); // Reset progress
    animationFrameRef.current = requestAnimationFrame(animateProgress); // Start animation

    hoverTimeoutRef.current = setTimeout(() => {
      onShowFullCertificate(certificate.image);
      // Reset after modal opens, or if user leaves and comes back quickly
      setProgress(0);
      cancelAnimationFrame(animationFrameRef.current);
      startTimeRef.current = null;
    }, HOVER_DURATION);
  };

  const handleMouseLeave = () => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
      hoverTimeoutRef.current = null;
    }
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = null;
    }
    setProgress(0); // Reset progress immediately on leave
    startTimeRef.current = null;
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
    };
  }, []);

  // Calculate stroke-dashoffset for circular progress
  const circumference = 2 * Math.PI * 20; // Radius of 20 for a 40x40 circle (smaller)
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <motion.div
      className="bg-secondary rounded-xl shadow-card-dark overflow-hidden p-6 cursor-pointer group flex flex-col h-full border border-borderSubtle hover:border-accent relative"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      whileHover={{
        // Continuous floating animation
        y: [-8, -12, -8], // Moves slightly up and down
        scale: 1.02,
        rotateX: 2,
        rotateY: -2,
        transformOrigin: 'top left',
        boxShadow: "0 0 25px var(--tw-colors-accent), 0 0 40px rgba(255, 127, 0, 0.4), 0 20px 40px rgba(0,0,0,0.8)"
      }}
      transition={{
        y: { repeat: Infinity, duration: 2, ease: "easeInOut" }, // Infinite floating
        default: { type: "spring", stiffness: 300, damping: 20 } // Default for other properties
      }}
      whileTap={{ scale: 0.98 }}
    >
      {/* Certificate Image/Icon Container */}
      <div className="relative w-full h-48 flex items-center justify-center mb-4">
        {certificate.image ? (
          <img
            src={certificate.image}
            alt={certificate.title}
            className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-105"
            onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/300x200/2C3E50/E0E0E0?text=Certificate"; }}
          />
        ) : (
          <div className="text-accent text-6xl">🏆</div>
        )}

        {/* Circular Progress Indicator - Smaller and at top-right corner */}
        <svg
          className="absolute top-4 right-4 w-12 h-12 opacity-0 group-hover:opacity-100 transition-opacity duration-300" // Smaller size (w-12 h-12) and positioned
          viewBox="0 0 40 40" // Smaller viewBox
          style={{ transform: 'rotate(-90deg)' }} // Rotate to start from top
        >
          <circle
            className="text-borderSubtle"
            strokeWidth="2" // Thinner stroke for smaller circle
            stroke="currentColor"
            fill="transparent"
            r="18" // Radius for 40x40 viewBox
            cx="20"
            cy="20"
          />
          <circle
            className="text-accent"
            strokeWidth="2" // Thinner stroke
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            stroke="currentColor"
            fill="transparent"
            r="18" // Radius for 40x40 viewBox
            cx="20"
            cy="20"
            style={{ transition: 'stroke-dashoffset 0.1s linear' }}
          />
        </svg>
      </div>

      <h3 className="text-xl font-bold text-textDark mb-2 leading-tight font-oxanium">
        {certificate.title}
      </h3>

      <p className="text-textLight text-sm mb-1 font-space-mono">
        Issued by: <span className="font-semibold text-textDark">{certificate.issuer}</span>
      </p>
      <p className="text-textLight text-sm mb-4 font-space-mono">
        Date: <span className="font-semibold text-textDark">{certificate.date}</span>
      </p>

      {certificate.description && (
        <p className="text-textLight text-sm mb-4 leading-relaxed line-clamp-4 font-space-mono">
          {certificate.description}
        </p>
      )}
    </motion.div>
  );
}

export default CertificateCard;