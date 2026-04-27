import { motion } from 'framer-motion';

const educationData = [
  {
    degree: "B.Tech in Electronics & Communication Engineering",
    institution: "Narula Institue of Technology, Kolkata",
    year: "2023 - 2027",
    description: "Focused on core areas like analog & digital electronics, communication systems, signal processing, and embedded systems, along with a strong foundation in programming and problem-solving.",
  },
  {
    degree: "12th Standard (ISC)",
    institution: "St.Stephen's School, Dum Dum",
    year: "2022-2023",
    description: "Scored 85.25% and completed with a strong foundation in Physics, Chemistry, Biology and Mathematics, paving the way for a transition into engineering.",
  },
  {
    degree: "10th Standard (ICSE)",
    institution: "St.Stephen's School, Dum Dum",
    year: "2020-2021",
    description: "Completed general science academic studies with 85.50%.",
  }
];

const Education = () => {
  return (
    <section id="education" className="py-24 px-6 max-w-4xl mx-auto">
      <motion.h2 
        initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
        className="text-4xl font-bold mb-16 text-center"
      >
        <span className="text-neonPurple">02. </span>Education
      </motion.h2>

      {/* Timeline Container */}
      <div className="border-l-2 border-white/10 pl-8 ml-4 md:ml-12 space-y-12 relative">
        {educationData.map((item, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            className="relative"
          >
            {/* Glowing Timeline Dot */}
            <div className="absolute -left-[41px] top-1.5 h-4 w-4 rounded-full bg-darkBg border-2 border-neonPurple shadow-[0_0_10px_rgba(168,85,247,0.8)]"></div>
            
            {/* Glassmorphism Card */}
            <div className="bg-black/10 border border-white/10 p-6 md:p-8 rounded-xl backdrop-blur-sm shadow-xl hover:shadow-[0_0_25px_rgba(168,85,247,0.15)] transition-shadow duration-300">
              <span className="text-neonBlue text-sm font-mono font-semibold tracking-wider mb-2 block">
                {item.year}
              </span>
              <h3 className="text-2xl font-bold text-white mb-1">
                {item.degree}
              </h3>
              <h4 className="text-lg text-gray-400 mb-4 font-light">
                {item.institution}
              </h4>
              <p className="text-gray-300 leading-relaxed text-sm md:text-base">
                {item.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Education;