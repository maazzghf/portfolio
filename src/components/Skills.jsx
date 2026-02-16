import { motion } from "framer-motion";
import {
  DiPhp,
  DiPython,
  DiLinux,
  DiJavascript1,
  DiDatabase,
  DiGit,
  DiNodejs,
  DiVisualstudio,
  DiTerminal,
  DiMysql
} from "react-icons/di";
import {
  FaLaravel,
  FaReact,
  FaWindows
} from "react-icons/fa";
import {
  RiTailwindCssFill
} from "react-icons/ri";
import {
  SiAdobephotoshop,
  SiPostman,
  SiParrotsecurity
} from "react-icons/si";
import { TbBrandCSharp } from "react-icons/tb";

const SectionTitle = ({ title, highlight }) => (
  <h3 className="font-bold font-orbitron text-xl text-green-600 mb-5">
    <span className="dark:text-white">{highlight}</span> {title}
  </h3>
);

const iconBoxStyle =
  "flex justify-center items-center w-[120px] h-[100px] rounded-md \
   border border-green-500/30 dark:border-green-500/30 \
   hover:border-green-500 transition-all duration-300 cursor-pointer \
   shadow-[0_0_10px_rgba(34,197,94,0.2)] dark:shadow-[0_0_10px_rgba(74,222,128,0.2)] \
   hover:shadow-[0_0_20px_rgba(34,197,94,0.5)] dark:hover:shadow-[0_0_20px_rgba(74,222,128,0.5)] \
   bg-transparent group";

const iconStyle =
  "text-4xl text-black dark:text-white group-hover:text-green-400 transition-all duration-300";

const Skills = () => {
  const skills = [
    <DiPhp />, <DiPython />, <DiJavascript1 />, <DiDatabase />,
    <RiTailwindCssFill />, <TbBrandCSharp />, <DiGit />, <DiMysql />,
    <FaLaravel />, <FaReact />, <DiNodejs />
  ];

  const tools = [
    <DiLinux />, <SiAdobephotoshop />, <DiVisualstudio />, <DiTerminal />,
    <SiPostman />, <FaWindows />, <SiParrotsecurity />
  ];

  return (
    <section id="skills" className="w-full max-w-7xl mx-auto px-4">
      <SectionTitle title="Skillset" highlight="Professional" />
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 place-items-center mt-10 mb-14">
        {skills.map((icon, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            viewport={{ once: true }}
            className={iconBoxStyle}
          >
            <div className={iconStyle}>{icon}</div>
          </motion.div>
        ))}
      </div>

      <SectionTitle title="I use" highlight="Tools" />
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 place-items-center mt-10 mb-14">
        {tools.map((icon, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            viewport={{ once: true }}
            className={iconBoxStyle}
          >
            <div className={iconStyle}>{icon}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Skills;