import React, { useState } from 'react';
import { motion } from 'framer-motion';

function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitMessage('');

    if (!formData.name || !formData.email || !formData.message) {
      setSubmitMessage('Please fill in all fields.');
      setIsSubmitting(false);
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setSubmitMessage('Please enter a valid email address.');
      setIsSubmitting(false);
      return;
    }

    console.log('Form Data Submitted:', formData);

    try {
      // --- Replace this simulated submission with actual backend integration ---
      // Example: Using a service like Formspree or EmailJS
      // const response = await fetch('https://formspree.io/f/yourformid', { // Replace 'yourformid'
      //   method: 'POST',
      //   headers: {
      //     'Content-Type': 'application/json',
      //   },
      //   body: JSON.stringify(formData),
      // });
      //
      // if (response.ok) {
      //   setSubmitMessage('Message sent successfully!');
      //   setFormData({ name: '', email: '', message: '' }); // Clear form
      // } else {
      //   setSubmitMessage('Failed to send message. Please try again.');
      // }

      await new Promise(resolve => setTimeout(resolve, 1500));
      setSubmitMessage('Thank you for your message! I will get back to you soon.');
      setFormData({ name: '', email: '', message: '' });

    } catch (error) {
      console.error('Submission error:', error);
      setSubmitMessage('An error occurred. Please try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.form
      className="bg-secondary p-8 rounded-xl shadow-card-dark w-full max-w-lg mx-auto border border-borderSubtle"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8, duration: 0.6 }}
      onSubmit={handleSubmit}
    >
      <div className="mb-6">
        <label htmlFor="name" className="block text-textDark text-sm font-bold mb-2 font-space-mono">
          Name
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className="shadow-inner appearance-none border rounded w-full py-3 px-4 text-textDark leading-tight focus:outline-none focus:ring-2 focus:ring-accent bg-complementary border-borderSubtle placeholder-textLight transition-all duration-200 font-space-mono" // Changed bg-tertiary to bg-complementary
          placeholder="Your Name"
          required
        />
      </div>

      <div className="mb-6">
        <label htmlFor="email" className="block text-textDark text-sm font-bold mb-2 font-space-mono">
          Email
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          className="shadow-inner appearance-none border rounded w-full py-3 px-4 text-textDark leading-tight focus:outline-none focus:ring-2 focus:ring-accent bg-complementary border-borderSubtle placeholder-textLight transition-all duration-200 font-space-mono" // Changed bg-tertiary to bg-complementary
          placeholder="your.email@example.com"
          required
        />
      </div>

      <div className="mb-6">
        <label htmlFor="message" className="block text-textDark text-sm font-bold mb-2 font-space-mono">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          rows="6"
          className="shadow-inner appearance-none border rounded w-full py-3 px-4 text-textDark leading-tight focus:outline-none focus:ring-2 focus:ring-accent bg-complementary border-borderSubtle placeholder-textLight transition-all duration-200 font-space-mono" // Changed bg-tertiary to bg-complementary
          placeholder="Your message to Kshitij..."
          required
        ></textarea>
      </div>

      <motion.button
        type="submit"
        className="bg-accent hover:opacity-90 text-primary font-bold py-3 px-6 rounded-md transition-all duration-300 w-full text-lg flex items-center justify-center shadow-md hover:shadow-lg font-oxanium" // Button text color changed to primary
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        disabled={isSubmitting}
      >
        {isSubmitting ? (
          <>
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-primary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Sending...
          </>
        ) : (
          'Send Message'
        )}
      </motion.button>

      {submitMessage && (
        <motion.p
          className={`mt-4 text-center text-sm font-space-mono ${submitMessage.includes('successfully') ? 'text-green-500' : 'text-red-500'}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {submitMessage}
        </motion.p>
      )}
    </motion.form>
  );
}

export default ContactForm;