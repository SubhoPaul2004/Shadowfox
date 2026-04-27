import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import Typewriter from './Typewriter';

const Hero = () => {
  const titles = [
    "Electronics & Communication Engineer",
    "Full-Stack Web Developer",
    "Tech Enthusiast",
    "Lifelong Learner"
  ];

  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-20 relative">
      <div className="text-center z-10 px-4 relative flex flex-col items-center">
        
        {/* --- START OF PREMIUM GLASS CARD --- */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative p-10 md:p-20 rounded-[50px] bg-black/5 backdrop-blur-3xl border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.6)] flex flex-col items-center max-w-5xl overflow-hidden"
        >
          {/* Animated Background Glow inside the card */}
          <div className="absolute -top-24 -left-24 w-48 h-48 bg-neonBlue/10 blur-[80px] rounded-full animate-pulse"></div>
          <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-neonPurple/10 blur-[80px] rounded-full animate-pulse"></div>

          {/* Profile Image with "Aura" Glow */}
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="w-32 h-32 md:w-44 md:h-44 mb-10 rounded-full p-1 bg-gradient-to-tr from-neonBlue to-neonPurple shadow-[0_0_40px_rgba(0,240,255,0.3)] relative z-10"
          >
            <div className="w-full h-full rounded-full border-4 border-[#010208] overflow-hidden bg-[#010208]">
              <img 
                src="/profile.jpeg"  
                alt="Subhojit Paul" 
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          <div className="flex flex-col items-center relative z-10">
            <motion.p 
              className="font-orbitron text-white-400 mb-3 tracking-[0.4em] uppercase text-[10px] md:text-xl font-bold"
            >
              Hello there, I'm
            </motion.p>
            
            <motion.h1 
              className="font-orbitron text-5xl md:text-7xl font-black mb-6 tracking-tighter bg-gradient-to-b from-white via-white to-gray-400 bg-clip-text text-transparent pb-2 leading-tight drop-shadow-2xl"
            >
              Subhojit Paul
            </motion.h1>
            
            {/* SUBTITLE: Italicized Typewriter with Tech Font */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="font-tech italic text-xl md:text-2xl text-gray-200 mb-10 tracking-wide h-[40px] md:h-[48px] flex items-center justify-center opacity-90"
            >
              <span className="text-neonPurple mr-2 font-black not-italic">&gt;</span>
              <Typewriter words={titles} />
            </motion.div>
            
            {/* BUTTONS: iOS-style Glowy Glass */}
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="flex flex-col md:flex-row justify-center gap-6"
            >
              <Link to="projects" smooth={true} duration={500}>
                {/* View Projects: Frosted White Glass Button */}
                <button className="font-tech group relative px-10 py-4 rounded-full bg-white/90 text-black font-bold backdrop-blur-md border border-white/20 shadow-[0_0_20px_rgba(255,255,255,0.3)] transition-all hover:scale-105 hover:bg-white hover:shadow-[0_0_30px_rgba(255,255,255,0.5)] active:scale-95 cursor-pointer">
                  <span className="relative z-10">VIEW PROJECTS</span>
                </button>
              </Link>

              <Link to="contact" smooth={true} duration={500}>
                {/* Contact Me: Deep Translucent Glass Button */}
                <button className="font-tech px-10 py-4 rounded-full border border-white/20 text-white font-medium backdrop-blur-xl bg-white/5 shadow-[0_0_15px_rgba(255,255,255,0.05)] hover:bg-white/10 hover:border-white/40 hover:shadow-[0_0_25px_rgba(255,255,255,0.15)] transition-all hover:-translate-y-1 cursor-pointer tracking-widest">
                  CONTACT ME
                </button>
              </Link>
            </motion.div>
          </div>
        </motion.div>
        {/* --- END OF GLASS CARD --- */}

      </div>
    </section>
  );
};

export default Hero;