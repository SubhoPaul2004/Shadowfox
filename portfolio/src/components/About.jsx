import { motion } from 'framer-motion';

const About = () => {
  const skills = [
    "C", "C++", "Java (OOP)", "SQL", "DBMS", "DSA"
  ];

  return (
    <section id="about" className="py-24 px-6 max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        {/* Heading with Orbitron font */}
        <h2 className="font-orbitron text-4xl font-bold mb-12 text-center text-white tracking-tight">
          <span className="text-neonPurple">01. </span>About Me
        </h2>

        <div className="bg-white/[0.03] border border-white/10 p-8 md:p-12 rounded-[32px] backdrop-blur-xl shadow-2xl relative overflow-hidden">
          {/* Subtle background glow inside the card */}
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-neonPurple/5 blur-[100px] rounded-full"></div>

          <p className="font-tech text-gray-300 text-lg leading-relaxed mb-8">
            I am a pre-final year B.Tech student in Electronics and Communication Engineering with a growing focus on web development. I enjoy creating responsive and interactive web applications while continuously sharpening my problem-solving skills.
          </p>

          {/* --- SKILLS CHIPS SECTION --- */}
          <div className="mb-10">
            <p className="font-orbitron text-xs uppercase tracking-[0.3em] text-gray mb-6 opacity-80">
              Technical Foundation:
            </p>
            <div className="flex flex-wrap gap-3">
              {skills.map((skill, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -5, scale: 1.05 }}
                  className="px-5 py-2 rounded-xl bg-white/5 border border-white/10 text-white font-tech text-sm tracking-wider shadow-[0_4px_12px_rgba(0,0,0,0.3)] hover:border-neonBlue/50 hover:shadow-[0_0_20px_rgba(0,240,255,0.15)] transition-all cursor-default"
                >
                  {skill}
                </motion.div>
              ))}
            </div>
          </div>

          <p className="font-tech text-gray-300 text-lg leading-relaxed">
            I have worked on projects such as a hand gesture–based presentation pointer, a web-based restaurant reservation system, and an e-commerce platform, which have helped me apply my knowledge to real-world problems. I am continuously focused on improving my skills and exploring new technologies to grow as a developer.
          </p>
        </div>
      </motion.div>
    </section>
  );
};

export default About;