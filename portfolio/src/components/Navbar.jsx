import { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { motion } from 'framer-motion';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeTab, setActiveTab] = useState('Home');

  const navLinks = [
    { name: 'Home', target: 'home' },
    { name: 'About', target: 'about' },
    { name: 'Education', target: 'education' },
    { name: 'Projects', target: 'projects' },
    { name: 'Experience', target: 'experience' },
    { name: 'Contact', target: 'contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className="fixed top-0 w-full z-50 flex justify-center p-6">
      <motion.div
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className={`flex items-center justify-between px-8 py-3 rounded-full border transition-all duration-500 ${
          scrolled 
          ? 'bg-black/60 backdrop-blur-2xl border-white/10 shadow-[0_10px_40px_rgba(0,0,0,0.5)] w-[95%] md:w-[85%]' 
          : 'bg-transparent w-full border-transparent'
        }`}
      >
        {/* Logo */}
        <div className="cursor-pointer group">
          <Link to="home" spy={true} smooth={true} duration={500} onSetActive={() => setActiveTab('Home')}>
            <span className="font-orbitron text-2xl font-black tracking-tighter bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent group-hover:drop-shadow-[0_0_10px_rgba(34,211,238,0.8)] transition-all">
              S.P<span className="text-white"></span>
            </span>
          </Link>
        </div>

        {/* Desktop Nav Links - Optimized for Split Screen */}
<ul className="hidden md:flex items-center gap-x-1 lg:gap-x-2">
  {navLinks.map((link) => (
    <li key={link.name} className="relative">
      <Link
        to={link.target}
        spy={true}
        smooth={true}
        offset={-100}
        duration={500}
        onSetActive={() => setActiveTab(link.name)}
        // CHANGED: Reduced px-5 to px-3/4 and tracking to keep it compact
        className={`relative z-10 px-3 lg:px-5 py-2 font-tech text-[10px] lg:text-xs tracking-[0.15em] lg:tracking-[0.2em] uppercase font-bold transition-all duration-300 cursor-pointer whitespace-nowrap ${
          activeTab === link.name ? 'text-cyan-300' : 'text-gray-400 hover:text-white'
        }`}
      >
        {link.name}
      </Link>

      {/* THE AQUA GLOW PILL */}
      {activeTab === link.name && (
        <motion.div
          layoutId="nav-glow"
          className="absolute inset-0 bg-cyan-500/10 rounded-full border border-cyan-500/30 shadow-[0_0_20px_rgba(6,182,212,0.3),inset_0_0_10px_rgba(6,182,212,0.2)] z-0"
          transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
        />
      )}
    </li>
  ))}
</ul>

        {/* Mobile Menu Icon */}
        <div className="md:hidden text-cyan-400">
           <span className="font-tech text-[10px] uppercase font-black tracking-[0.3em] bg-cyan-950/50 px-3 py-1 rounded-full border border-cyan-500/30 shadow-[0_0_10px_rgba(6,182,212,0.2)]">
             Menu_Sys
           </span>
        </div>
      </motion.div>
    </nav>
  );
};

export default Navbar;