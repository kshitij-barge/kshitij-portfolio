import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

function CertificateModal({ isOpen, onClose, imageUrl }) {
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden'; // Prevent scrolling when modal is open
    } else {
      document.body.style.overflow = 'unset'; // Restore scrolling
    }
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4" // High z-index to be on top
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {/* Overlay background */}
          <motion.div
            className="absolute inset-0 bg-primary bg-opacity-80 backdrop-blur-sm" // Changed bg-black to bg-primary
            onClick={onClose} // Close on clicking outside
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* Modal content */}
          <motion.div
            className="relative bg-secondary rounded-lg shadow-2xl p-6 max-w-5xl max-h-[90vh] overflow-hidden flex flex-col items-center justify-center border border-accent"
            initial={{ scale: 0.8, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 50 }}
            transition={{ type: "spring", stiffness: 150, damping: 20 }}
          >
            <button
              onClick={onClose}
              className="absolute top-3 right-3 text-textLight hover:text-accent text-3xl font-bold z-10"
              aria-label="Close modal"
            >
              &times;
            </button>

            {imageUrl ? (
              <img
                src={imageUrl}
                alt="Full Certificate"
                className="max-w-full max-h-[calc(90vh-6rem)] object-contain rounded-md"
                onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/800x600/2C3E50/E0E0E0?text=Image+Not+Found"; }} // Placeholder matches new theme
              />
            ) : (
              <p className="text-textLight font-space-mono">Certificate image not available.</p>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default CertificateModal;