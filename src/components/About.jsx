import { motion } from "framer-motion";
import Logo from "../images/logo.png";


const About = () => {
  return (
    <section id="about" className="min-h-screen py-20 px-4 text-gray-900 dark:text-white" >
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* Image / Illustration */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <img
            src={Logo}
            alt="About Illustration"
            className="w-full h-auto opacity-65"
          />
        </motion.div>

        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold font-orbitron mb-4 text-green-600 dark:text-green-400">
            About Me
          </h2>
          <h1 className="text-lg font-orbitron mb-4 leading-relaxed">
            I'm a Freelance Front-end & Back-end Developer with over 3 years of experience, including desktop app development.
          </h1>
          <p className="font-rajdhani">
              Ilyass is a dynamic professional adept at full-stack development and desktop application design. With a background 
              in design, they seamlessly blend coding expertise with design sensibilities. Proficient in [ Html,CSS,js,php,react js,sql,bootstrapk,C# ] ,
              they craft intuitive user interfaces and robust back-end systems. Specializing in desktop applications, Ilyass excels at creating seamless 
              experiences across platforms. Their commitment to innovation and user-centric design drives their projects. Currently, Ilyass is focused on[ Web Development ], 
              eagerly exploring new opportunities in the digital landscape.
          </p>
          
        </motion.div>

      </div>
    </section>
  );
};

export default About;
