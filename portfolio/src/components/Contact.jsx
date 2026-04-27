import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaFacebook, FaWhatsapp, FaEnvelope } from 'react-icons/fa';

const Contact = () => {
  return (
    <section id="contact" className="py-24 px-6 max-w-4xl mx-auto text-center">
      <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}>
        <h2 className="text-4xl font-bold mb-8">
          <span className="text-neonPurple">05. </span>Get In Touch
        </h2>
        <p className="text-gray-400 mb-12 max-w-xl mx-auto">
          Whether you have a question about coding, want to discuss about electronics or  maybe just have a chat, my inbox is always open!
        </p>
        
        <div className="flex justify-center gap-6 mb-12">
          
         
          <a 
            href="https://mail.google.com/mail/?view=cm&fs=1&to=paulsubhojit2004@gmail.com" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="p-3 bg-white/5 rounded-full hover:bg-neonBlue/20 hover:text-neonBlue transition-all"
>
           <FaEnvelope size={24} />
          </a>

         
          <a href="https://wa.me/918902725109" target="_blank" rel="noopener noreferrer" className="p-3 bg-white/5 rounded-full hover:bg-green-500/20 hover:text-green-500 transition-all">
            <FaWhatsapp size={24} />
          </a>

          
          <a href="https://www.linkedin.com/in/subhojitpaul2004" target="_blank" rel="noopener noreferrer" className="p-3 bg-white/5 rounded-full hover:bg-blue-600/20 hover:text-blue-500 transition-all">
            <FaLinkedin size={24} />
          </a>

          
          <a href="https://github.com/SubhoPaul2004" target="_blank" rel="noopener noreferrer" className="p-3 bg-white/5 rounded-full hover:bg-gray-700/50 hover:text-white transition-all">
            <FaGithub size={24} />
          </a>

           
          <a href="https://www.facebook.com/profile.php?id=61553252678815" target="_blank" rel="noopener noreferrer" className="p-3 bg-white/5 rounded-full hover:bg-blue-500/20 hover:text-blue-500 transition-all">
            <FaFacebook size={24} />
          </a>
          

        </div>
      </motion.div>
    </section>
  );
};

export default Contact;