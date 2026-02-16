// Footer.jsx
import { FaGithub, FaLinkedin, FaEnvelope, FaInstagram } from "react-icons/fa";
import { motion } from "framer-motion";

const Footer = () => {
  return (
    <footer className="bg-transparent border-t border-gray-200 dark:border-gray-700 py-8 px-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6"
      >
        {/* Left Text */}
        <div className="text-center md:text-left">
          <h4 className="text-xl font-orbitron font-bold text-green-500 mb-2">
            Thank you for visiting
          </h4>
          <p className="text-gray-700 dark:text-gray-300 text-sm">
            I craft modern full-stack experiences with Laravel, React, TailwindCSS & Framer Motion.  
            Passionate about building sleek, performant apps — open to exciting collaborations!
          </p>
        </div>

        {/* Social Icons */}
        <div className="flex gap-5 text-2xl">
          <a
            href="https://github.com/maazzghf"
            target="_blank"
            rel="noreferrer"
            className="text-gray-600 dark:text-gray-300 hover:text-green-500 transition"
          >
            <FaGithub />
          </a>
          <a
            href="https://linkedin.com/in/yourusername"
            target="_blank"
            rel="noreferrer"
            className="text-gray-600 dark:text-gray-300 hover:text-green-500 transition"
          >
            <FaInstagram />
          </a>
          <a
            href="mailto:youremail@example.com"
            className="text-gray-600 dark:text-gray-300 hover:text-green-500 transition"
          >
            <FaEnvelope />
          </a>
        </div>
      </motion.div>

      {/* Bottom Copyright */}
      <div className="text-center mt-6 text-xs text-gray-500 dark:text-gray-400">
        &copy; {new Date().getFullYear()} Your Ilyass. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
