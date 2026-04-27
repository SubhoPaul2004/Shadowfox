import { motion } from 'framer-motion';

const experienceData = [
  {
    role: "Full-Stack Developer Intern",
    company: "Shadowfox",
    year: "April,2026 - Present",
    description: "Gaining experience on developing responsive web applications using full stack technologies.",
  },
  {
    role: "Android Developer Intern",
    company: "Eduskills Foundation",
    year: "January - March,2026",
    description: "Gained hands-on experience in building Android applications using Kotlin, working with UI components, activity lifecycle, APIs, and basic database integration, along with implementing modern app development practices",
  }
];

const Experience = () => {
  return (
    <section id="experience" className="py-24 px-6 max-w-4xl mx-auto">
      <motion.h2 
        initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
        className="text-4xl font-bold mb-16 text-center"
      >
        <span className="text-neonBlue">04. </span>Experience
      </motion.h2>

      <div className="border-l-2 border-white/10 pl-8 ml-4 md:ml-12 space-y-12 relative">
        {experienceData.map((item, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            className="relative"
          >
            {/* Glowing Timeline Dot */}
            <div className="absolute -left-[41px] top-1.5 h-4 w-4 rounded-full bg-darkBg border-2 border-neonBlue shadow-[0_0_10px_rgba(0,240,255,0.8)]"></div>
            
            <div className="bg-black/10 border border-white/20 p-6 md:p-8 rounded-xl backdrop-blur-sm shadow-xl hover:shadow-[0_0_25px_rgba(0,240,255,0.15)] transition-shadow duration-300">
              <span className="text-neonPurple text-sm font-mono font-semibold tracking-wider mb-2 block">
                {item.year}
              </span>
              <h3 className="text-2xl font-bold text-white mb-1">
                {item.role}
              </h3>
              <h4 className="text-lg text-gray-400 mb-4 font-light">
                {item.company}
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

export default Experience;