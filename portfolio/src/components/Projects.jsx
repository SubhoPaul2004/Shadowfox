import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const projects = [
  {
    title: "My Portfolio Website",
    description: "A premium, high-performance developer showcase featuring an iOS-inspired glassmorphism aesthetic, dynamic ambient lighting, and an automated scroll-spy navigation system. Engineered for high-vibrancy UX with a deep focus on technical typography and motion design.",
    tech: ["React 19", "Vite", "Tailwind CSS", "Framer Motion", "PostCSS"],
    github: "https://github.com/your-username/my-portfolio", // Add your actual link here!
    live: "https://your-portfolio.vercel.app" // Add your Vercel link here!
  },
  {
    title: "Hand Gesture–Based Presentation Pointer",
    description: "Gesture-Controlled Presentation Tool — A Python application that uses MediaPipe and OpenCV to detect hand gestures via webcam, enabling hands-free slide navigation, annotation drawing, and pointer control in real time.",
    tech: [ "Python","MediaPipe", "OpenCV" , "Numpy", "cvzone"],
    github: "https://github.com/SubhoPaul2004/Hand-gesture-recognised-Presentation-pointer",
    live: "#"
  },

  {
    title: "Restaurant Reservation Web App",
    description: "A high-performance hospitality platform engineered for seamless table management and real-time booking. Developed with a focus on state management and secure data persistence, featuring an intuitive dashboard and a responsive, conversion-focused user interface.",
    tech: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
    github: "https://github.com/SubhoPaul2004/restaurant-reservation",
    live: "https://restaurant-reservation-orcin-mu.vercel.app/"
  },


  {
    title: "Tech E-commerce Platform",
    description: "A feature-rich digital marketplace built for speed and security. Features include a dynamic product catalog with advanced filtering, a secure checkout pipeline, and an integrated admin dashboard for real-time inventory management and order tracking with an Admin panel.",
    tech: ["React", "Node.js", "Express", "MongoDB", "Redux"],
    github: "https://github.com/SubhoPaul2004/e-commerce-",
    live: "https://e-commerce-frontend-flax-sigma.vercel.app/"
  },
  
   /* for future projects, copy this template and paste it here*/
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 px-6 max-w-6xl mx-auto">
      <motion.h2 
        initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
        className="text-4xl font-bold mb-12 text-center"
      >
        <span className="text-neonBlue">03. </span>Featured Projects
      </motion.h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="bg-black/10 border border-white/20 rounded-xl p-6 group hover:-translate-y-2 transition-transform duration-300 hover:shadow-[0_0_25px_rgba(0,240,255,0.2)]"
          >
            <h3 className="text-2xl font-semibold mb-3 group-hover:text-neonBlue transition-colors">
              {project.title}
            </h3>
            <p className="text-gray-400 mb-6 text-sm leading-relaxed">
              {project.description}
            </p>
            <div className="flex flex-wrap gap-2 mb-6">
              {project.tech.map((tech, i) => (
                <span key={i} className="text-xs font-mono text-black bg-white/40 px-2 py-1 rounded">
                  {tech}
                </span>
              ))}
            </div>
            <div className="flex gap-4">
              <a href={project.github} className="text-gray-400 hover:text-white transition-colors"><FaGithub size={20} /></a>
              <a href={project.live} className="text-gray-400 hover:text-neonBlue transition-colors"><FaExternalLinkAlt size={18} /></a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;