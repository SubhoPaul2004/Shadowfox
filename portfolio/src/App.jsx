import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Education from './components/Education';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import AnimatedBackground from './components/AnimatedBackground';

function App() {
  return (
    /* 1. THE ROOT: Pure Deep Void */
    <div className="font-sans antialiased selection:bg-neonPurple selection:text-white min-h-screen bg-[#010208] relative text-white overflow-hidden">
      
      {/* 2. THE IMAGE LAYER: Tightened Mask */}
      {/* Changed black_50% to black_30% so the edges start darkening much sooner */}
      <div 
        className="fixed inset-0 z-0 opacity-35 bg-[url('/background.png')] bg-cover bg-center bg-no-repeat mix-blend-lighten [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]"
        aria-hidden="true"
      ></div>

      {/* 3. AMBIENT GLOW & THE BLACK MASK */}
      <div className="fixed inset-0 pointer-events-none z-[1]">
        {/* Left side Orange Glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_50%,rgba(255,135,37,0.7)_0%,transparent_70%)] mix-blend-screen opacity-90"></div>
        
        {/* Right side Aqua Glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_50%,rgba(0,240,255,0.5)_0%,transparent_70%)] mix-blend-screen opacity-90"></div>
          
        {/* THE BLACK MASK (Vignette): 
            This layer forces the eye to the center by darkening the outer 40% of the screen */}
        <div className="absolute inset-0 bg-[square-gradient(circle_at_center,transparent_60%,#010208_25%)]"></div>
      </div>

      {/* 4. PARTICLE LAYER */}
      <div className="fixed inset-0 z-[2] opacity-30">
        <AnimatedBackground />
      </div>

      {/* 5. THE GLASS OVERLAY: High-Contrast Frost */}
      {/* Balanced brightness at 1.0 (Neutral) with higher saturation for color pop */}
      <div className="fixed inset-0 pointer-events-none z-[3] overflow-hidden">
        <div className="absolute inset-0 backdrop-blur-[25px] backdrop-saturate-[200%] backdrop-brightness-[1.0] bg-black/25"></div>
        
        {/* Soft color bleed to blend the orange and aqua into the glass */}
        <div className="absolute inset-0 opacity-[0.15] bg-[linear-gradient(130deg,#ff8a00_0%,#00f0ff_100%)] mix-blend-overlay"></div>
        
        {/* Premium Edge Highlight */}
        <div className="absolute inset-0 top-0 h-[1px] bg-white/15"></div>
      </div>

      {/* 6. MAIN CONTENT */}
      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Education />
          <Projects />
          <Experience />
          <Contact />
        </main>
        
        <footer className="text-center py-10 border-t border-white/5 mt-12 bg-black/60 backdrop-blur-xl">
          <p className="font-orbitron tracking-[0.3em] uppercase text-[10px] text-gray-500">
            MY PORTFOLIO | Subhojit Paul | 2026
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;