import React from 'react';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { ChevronDown, Github, Linkedin, Mail, Download } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center relative overflow-hidden pt-20 bg-hero-gradient">
      {/* Dynamic Background Elements */}
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3], 
          rotate: [0, 90, 0]
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute top-[-10%] right-[-10%] w-[300px] h-[300px] md:w-[500px] md:h-[500px] bg-accent/10 rounded-full blur-[80px] md:blur-[120px] pointer-events-none"
      />
      <motion.div 
        animate={{ 
          scale: [1, 1.3, 1],
          opacity: [0.3, 0.6, 0.3],
          x: [0, 50, 0] 
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-[-10%] left-[-10%] w-[250px] h-[250px] md:w-[400px] md:h-[400px] bg-purple-500/10 rounded-full blur-[60px] md:blur-[100px] pointer-events-none"
      />
      
      {/* Smoother Gradient Overlay */ }
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-bg-primary/50 to-bg-primary pointer-events-none"></div>

      <div className="container max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-8 lg:gap-16 items-center relative z-10">
        
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center md:text-left order-2 md:order-1"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-block px-3 py-1 mb-4 text-sm font-medium text-accent bg-accent/10 rounded-full border border-accent/20 animate-pulse"
          >
            Available for Work
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-5xl md:text-6xl lg:text-7xl font-bold text-text-primary mb-6 leading-tight"
          >
            Hi, I'm <br />
            <motion.span 
              className="text-accent inline-block"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              Joel P Joseph
            </motion.span>
          </motion.h1>
          
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="text-2xl md:text-3xl text-text-secondary font-medium mb-8 h-10 flex justify-center md:justify-start items-center gap-2"
          >
            <TypeAnimation
              sequence={[
                'Full Stack Developer',
                2000,
                'React Specialist',
                2000,
                'Django Expert',
                2000,
                'UI/UX Enthusiast',
                2000
              ]}
              wrapper="span"
              speed={50}
              className="text-text-primary font-bold"
              repeat={Infinity}
            />
            <span className="animate-pulse text-accent">|</span>
          </motion.div>

          {/* Mobile-Only Profile Image (Circular - Professional) */}
          <div className="block md:hidden mb-10 relative flex justify-center">
             <div className="relative w-64 h-64">
                {/* Static Blue Background */}
                <div className="absolute inset-0 bg-blue-500 rounded-full blur-[3px] opacity-90" />
                <div className="absolute inset-2 bg-gradient-to-b from-blue-400 to-blue-600 rounded-full" />
                
                <motion.div 
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.8 }}
                    className="relative w-full h-full rounded-full border-[6px] border-bg-primary overflow-hidden z-10 shadow-2xl"
                >
                   <img 
                    src="/profile.jpg" 
                    alt="Joel P Joseph" 
                    className="w-full h-full object-cover"
                   />
                </motion.div>
             </div>
          </div>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="text-text-secondary text-base md:text-lg mb-10 max-w-lg mx-auto md:mx-0 leading-relaxed"
          >
            B.Tech graduate specializing in full stack web development, building scalable applications using React, Django, and RESTful APIs with a strong UI focus.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1 }}
            className="flex flex-col sm:flex-row items-center gap-6 mb-10 justify-center md:justify-start"
          >
             <motion.a
              whileHover={{ scale: 1.08, boxShadow: "0 0 30px rgba(59, 130, 246, 0.6)" }}
              whileTap={{ scale: 0.95 }}
              href="/Resume.pdf" 
              download
              className="px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-500 text-white font-bold rounded-full shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 transition-all flex items-center justify-center gap-2 min-w-[200px] relative overflow-hidden group"
            >
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-blue-400 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity"
                animate={{ x: ['-100%', '100%'] }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              />
              <Download size={20} className="relative z-10" />
              <span className="relative z-10">Download Resume</span>
            </motion.a>
            
            {/* Social Icons */}
            <div className="flex gap-5 text-text-secondary">
                {[
                    {Icon: Github, href: "https://github.com/JoelPJoseph"}, 
                    {Icon: Linkedin, href: "https://linkedin.com/in/JoelPJoseph"}, 
                    {Icon: Mail, href: "mailto:joelpjoseph3@gmail.com"}
                ].map(({Icon, href}, index) => (
                    <motion.a
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.2 + index * 0.1 }}
                        whileHover={{ y: -5, scale: 1.2, color: 'var(--accent)' }}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors hover:text-accent"
                    >
                        <Icon size={24} />
                    </motion.a>
                ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Desktop Profile Image (Circular - Professional) */}
        <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden md:flex justify-center order-1 md:order-2"
        >
            <div className="relative w-80 h-80 lg:w-[450px] lg:h-[450px] flex items-center justify-center group">
                {/* Static Blue Circle Background */}
                <div className="absolute inset-0 bg-blue-500 rounded-full blur-[3px] opacity-90 z-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute inset-4 bg-gradient-to-b from-blue-400 to-blue-600 rounded-full z-0" />
                
                {/* Image Container */}
                <motion.div 
                  whileHover={{ scale: 1.03 }}
                  transition={{ duration: 0.3 }}
                  className="relative w-full h-full rounded-full overflow-hidden border-[8px] border-bg-primary z-10 shadow-2xl"
                >
                   <img 
                    src="/profile.jpg" 
                    alt="Joel P Joseph" 
                    className="w-full h-full object-cover"
                   />
                </motion.div>
            </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 1, repeat: Infinity, repeatType: "reverse" }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-text-secondary cursor-pointer hidden md:block" // Hidden on small mobile to save vertical space? Or keep it. Let's keep it but maybe adjust bottom.
        onClick={() => document.getElementById('about').scrollIntoView({ behavior: 'smooth' })}
      >
        <ChevronDown size={32} />
      </motion.div>
    </section>
  );
};

export default Hero;
