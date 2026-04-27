import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

const AnimatedBackground = () => {
  const [particles, setParticles] = useState([]);

  // Generate random particles only once when the component loads
  useEffect(() => {
    const newParticles = Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      size: Math.random() * 10 + 2, // Sizes between 2px and 12px
      left: Math.random() * 100, // Random horizontal start (0-100%)
      top: Math.random() * 100, // Random vertical start (0-100%)
      duration: Math.random() * 10 + 15, // Speed: 15s to 25s
      delay: Math.random() * 5, 
      isPurple: Math.random() > 0.5 
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          // 1. Removed the 'opacity-60' class so they can hit full brightness
          className={`absolute rounded-full ${p.isPurple ? 'bg-neonPurple' : 'bg-neonBlue'}`}
          style={{
            width: `${p.size}px`,
            height: `${p.size}px`,
            left: `${p.left}%`,
            top: `${p.top}%`,
            // 2. Doubled the glow size from 10px to 20px and made it denser
            boxShadow: `0 0 20px 2px ${p.isPurple ? '#7410d1' : '#45dce7f8'}`
          }}
          animate={{
            y: [0, -1000],
            x: [0, 50, -50, 0],
            // 3. Changed max opacity from 0.8 to 1 (100% brightness)
            opacity: [0, 1, 0], 
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            ease: "linear",
            delay: p.delay
          }}
        />
      ))}
    </div>
  );
};

export default AnimatedBackground;