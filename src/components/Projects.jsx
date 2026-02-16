// Project.jsx
import { FaGithub } from "react-icons/fa";
import { HiOutlineExternalLink } from "react-icons/hi";
import { motion } from "framer-motion";
import EcomerceWebsite from "../images/bg1.PNG";
import Portfolio from "../images/bg3.PNG";
import AnimationScroling from "../images/bg4.PNG";
import Istimara from "../images/bg2.PNG";
import Todolist from "../images/bg5.PNG";
import Meeting from "../images/bg6.PNG";
import Student from "../images/bg7.PNG";
import MrrobotStor from "../images/mrrobotStore.png";
;
const projects = [
  {
    title: "Ecomerce Website Laravel",
    description:
      "I developed an e-commerce website using Laravel, specifically designed for selling traditional Moroccan clothing such as Kaftans, Kimonos, and Jellabas. The website features a clean and elegant design that reflects Moroccan heritage, with product pages, a shopping cart, and a cash-on-delivery order system. The goal of the project was to provide a smooth and user-friendly shopping experience for high-end Moroccan fashion.",
    image: EcomerceWebsite, // 🛠️ بدّل الصورة حسب مشروعك
    github: "https://github.com/maazzghf",
    demo: "https://chatify-demo.com",
  },
  {
    title: "Portfolio Website",
    description:
      "I created a personal portfolio website using React.js, featuring smooth animations with Framer Motion and AOS. The design is modern and fully responsive, including interactive sections like a typewriter-effect introduction, smooth scrolling between sections, and visually engaging project showcases. The goal was to present my skills and projects in a clean, animated, and professional way that reflects my creative developer profile.",
    image: Portfolio,
    github: "https://github.com/maazzghf",
    demo: "https://mazads.github.io/portfolio/",
  },
  {
    title: "Student Absence Tracking System – Laravel Web App",
    description:
      "I developed a Laravel-based web application for school administration to manage and track student absences. Teachers can register and log in to submit daily absence forms, including student names, number of absence days, absence percentage, and remarks. The system is designed to categorize data by academic level and group. At the end of each month, the administrator can view and print a detailed absence report through a clean and organized dashboard.",
    image: Istimara,
    github: "https://github.com/maazzghf",
    demo: "https://mowadaba.kesug.com/public/",
  },
  {
    title: "E-Commerce Website — Laravel",
    description:
      "A full-stack e-commerce web application built using Laravel for the backend and Blade, Bootstrap, and JavaScript for the frontend. This platform specializes in selling electronics, smartphones, smart watches, and related accessories. It includes product management, shopping cart functionality, order processing with Cash on Delivery, admin dashboard, authentication system, and a responsive modern UI. The project demonstrates strong backend logic, database design, CRUD operations, secure authentication, and a complete online store workflow.",
    image: MrrobotStor,
    github: "https://mowadaba.kesug.com/public/",
    demo: "https://mrroboot.com/",
  },

  {
    title: "Video Meeting App — React.js & ZegoCloud API",
    description:
      "A real-time video conferencing application built with React.js and powered by the ZegoCloud API for seamless audio/video communication. This app allows users to create or join meetings, interact in real time, and experience a smooth, modern interface — making it ideal for remote collaboration and virtual communication.",
    image: Meeting,
    github: "https://github.com/maazzghf/todolis-app-api.git",
    demo: "#",
  },
  {
    title: " Student Management System — Laravel API & React.js",
    description:
      "A secure and scalable Student Management System built with React.js (frontend) and a Laravel REST API (backend), designed to simplify the administration of student data. The system allows admins and authorized users to create, view, update, and delete student records, manage class information, and monitor academic performance through a responsive and user-friendly interface",
    image: Student,
    github: "https://github.com/maazzghf/school-mangement.git",
    demo: "#",
  },
];

const ProjectCard = ({ project }) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6 }}
    viewport={{ once: true }}
    className="bg-transparent border border-green-500/30 hover:border-green-500 
               rounded-lg p-4 shadow-md 
               hover:shadow-[0_0_20px_rgba(34,197,94,0.5)] 
               transition-all duration-300"
  >
    <div className="w-full h-48 mb-4 bg-black/80 dark:bg-white/10 rounded-md overflow-hidden flex items-center justify-center">
      <img
        src={project.image}
        alt={project.title}
        className="w-full h-full object-contain"
      />
    </div>
    <h3 className="text-xl font-semibold mb-2 text-center text-gray-900 dark:text-white">
      {project.title}
    </h3>
    <p className="text-sm text-gray-700 dark:text-gray-300 mb-4 text-justify">
      {project.description}
    </p>
    <div className="flex justify-center gap-4">
      <a
        href={project.github}
        target="_blank"
        rel="noreferrer"
        className="flex items-center gap-2 text-white bg-green-600 px-4 py-1.5 rounded-md text-sm hover:bg-green-700 transition"
      >
        <FaGithub /> GitHub
      </a>
      <a
        href={project.demo}
        target="_blank"
        rel="noreferrer"
        className="flex items-center gap-2 text-white bg-green-600 px-4 py-1.5 rounded-md text-sm hover:bg-green-700 transition"
      >
        <HiOutlineExternalLink /> Demo
      </a>
    </div>
  </motion.div>
);

const Projects = () => {
  return (
    <section id="projects" className="px-6 py-16 bg-transparent">
      <h2 className="text-3xl font-orbitron font-bold text-green-500 text-center mb-10">
        My Projects
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <ProjectCard key={index} project={project} />
        ))}
      </div>
    </section>
  );
};

export default Projects;
