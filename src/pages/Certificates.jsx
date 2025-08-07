import React, { useState } from 'react';
import { motion } from 'framer-motion';
import CertificateCard from '../components/CertificateCard';
import CertificateModal from '../components/CertificateModal';

const certificatesData = [
  {
    title: 'VOLTZFEST - Ideathon Winner',
    issuer: 'VPKBIET, Electrical Dept.',
    date: 'February 2025',
    image: '/assets/certificate-images/voltZfest.jpeg',
    description: 'Secured 1st place in the Ideathon, showcasing innovative problem-solving and presentation skills.',
  },
  {
    title: 'TECH UTOPIA - 8-Hour Hackathon Participation',
    issuer: 'VPKBIET, Computer Dept.',
    date: 'April 2025',
    image: '/assets/certificate-images/TECH UTOPIA.jpeg',
    description: 'Participated in an intensive hackathon, developing the Disaster Management System under pressure.',
  },
  {
    title: 'Java DSA Course Completion',
    issuer: 'Apna College',
    date: 'August 2024',
    image: '/assets/certificate-images/Apna college DSA.jpeg',
    description: 'Mastered fundamental Data Structures and Algorithms with Java, solidifying problem-solving foundations.',
  },
  {
    title: 'MERN Stack Web Development Course',
    issuer: 'Apna College',
    date: 'January 2025',
    image: '/assets/certificate-images/Apna college MERN.jpeg',
    description: 'Completed comprehensive MERN stack training, gaining hands-on experience in building robust and scalable web applications.',
  },
  {
    title: 'React.js & Redux Certification',
    issuer: 'Knowledge Gate (Youtube Course)',
    date: 'February 2025',
    image: '/assets/certificate-images/React.js Knowledge Gate.jpeg',
    description: 'Achieved certification in React.js and Redux, demonstrating proficiency in building dynamic user interfaces and managing complex application state effectively. This validates my expertise in modern front-end development.',
  },
];

function Certificates() {
  const [showModal, setShowModal] = useState(false);
  const [selectedCertificateImage, setSelectedCertificateImage] = useState('');

  const handleShowCertificateModal = (imageSrc) => {
    setSelectedCertificateImage(imageSrc);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedCertificateImage('');
  };

  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
        when: "beforeChildren",
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50, rotateX: -10 },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
      },
    },
  };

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
          variants={cardVariants}
        >
          My Certifications
          <span className="block absolute bottom-0 left-1/2 w-0 h-1 bg-accent transform -translate-x-1/2 transition-all duration-300 group-hover:w-full rounded-full shadow-glow-accent"></span>
        </motion.h2>

        <motion.p
          className="text-lg md:text-xl text-textLight leading-relaxed drop-shadow-text-glow font-space-mono"
          variants={cardVariants}
        >
          A testament to continuous learning, showcasing achievements in both <span className="text-accent font-semibold">skill development</span> and <span className="text-accent font-semibold">competitive events</span> like hackathons and ideathons.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-6xl">
        {certificatesData.map((certificate, index) => (
          <motion.div key={index} variants={cardVariants}>
            <CertificateCard
              certificate={certificate}
              onShowFullCertificate={handleShowCertificateModal}
            />
          </motion.div>
        ))}
      </div>

      {/* Certificate Modal */}
      {showModal && (
        <CertificateModal
          isOpen={showModal}
          onClose={handleCloseModal}
          imageUrl={selectedCertificateImage}
        />
      )}
    </motion.section>
  );
}

export default Certificates;
