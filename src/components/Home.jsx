import { FaGithub, FaLinkedin, FaFacebook, FaInstagram } from "react-icons/fa";
import Logo from "../images/logo.png";
import Typewriter from "typewriter-effect"; 
import { motion } from "framer-motion";
import AOS from "aos";
import "aos/dist/aos.css";


export default function HomeSection() {
  return (
    <section 
      id="home"
      className="min-h-screen flex flex-col-reverse md:flex-row items-center justify-center px-6 md:px-16 pt-24 gap-10 relative z-10"
    >
      {/* LEFT TEXT CONTENT */}
      <motion.div 
      initial={{ opacity: 0, y: 50}} 
      animate= {{opacity: 1,y: 0}}
      transition={{duration: 0.6}}
      className="flex-1 text-center md:text-left">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-3">
         AFSSA ILYASS
        </h1>

        <h4 className="text-xl md:text-2xl font-orbitron text-green-600 dark:text-green-400 font-semibold mb-4">
          <Typewriter 
            options={{
                strings: [
                    "Full Stack Developer",
                    "Mobile App Dev",
                    "UI/UX Designer"
                ],
                autoStart: true,
                loop: true,
            }}
          />
        </h4>

        <p className="text-gray-700 font-rajdhani dark:text-gray-300 max-w-xl mb-6">
          Ilyass is a dynamic professional skilled in building responsive websites, web apps, and mobile interfaces. Merges design thinking with strong backend knowledge in Laravel & Node.
        </p>

        {/* SOCIAL ICONS */}
        <div className="flex justify-center md:justify-start gap-4 text-2xl text-gray-700 dark:text-gray-300">
          <a href="https://github.com/maazzghf" target="_blank" rel="noreferrer">
            <FaGithub className="hover:text-green-500 transition animate-bounce" />
          </a>
          <a href="https://linkedin.com/in/yourusername" target="_blank" rel="noreferrer">
            <FaLinkedin className="hover:text-green-500 transition animate-bounce" />
          </a>
          <a href="https://facebook.com/yourusername" target="_blank" rel="noreferrer">
            <FaFacebook className="hover:text-green-500 transition animate-bounce" />
          </a>
          <a href="https://instagram.com/yourusername" target="_blank" rel="noreferrer">
            <FaInstagram className="hover:text-green-500 transition animate-bounce" />
          </a>
        </div>
        {/*button cv */}
            <div className="mt-6">
                    <a href="/public/CV.pdf" download="ilyass-cv.pdf" className="inline-block bg-green-600 text-white px-6 py-2 rounded-lg shadow hover:bg-green-700 transition">Download CV</a>
            </div>
      </motion.div>

      {/* RIGHT IMAGE */}
      <div className="flex-1 flex justify-center">
        <img
          src={Logo}
          alt="Maza Logo"
          className="w-64 h-64 md:w-80 md:h-80 object-contain animate-bounce"
        />
      </div>
      
    </section>
  );
}
