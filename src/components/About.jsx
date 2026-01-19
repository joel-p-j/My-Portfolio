import React from 'react';
import { motion } from 'framer-motion';
import { User, Code, MapPin, Mail, Phone, Calendar } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-bg-secondary relative overflow-hidden">
       {/* Animated Background Decor */}
       <motion.div 
         animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1],
         }}
         transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
         className="absolute top-20 -left-20 w-96 h-96 bg-accent/10 rounded-full blur-[100px] pointer-events-none" 
       />
       <motion.div 
         animate={{ 
            x: [0, 50, 0],
            opacity: [0.1, 0.2, 0.1],
         }}
         transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
         className="absolute bottom-20 -right-20 w-80 h-80 bg-purple-500/10 rounded-full blur-[100px] pointer-events-none" 
       />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-2">About Me</h2>
          <div className="w-20 h-1 bg-accent mx-auto mb-8 rounded-full"></div>
          
          <p className="text-text-secondary text-lg leading-relaxed">
            I am a recent <strong>B.Tech graduate in Computer Science</strong> from Baselios Mathews II College of Engineering 
            (2021-2025). My journey in tech is driven by curiosity and a desire to build things that matter.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Left Card: My Journey */}
            <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                whileHover={{ y: -10 }}
                className="bg-bg-card p-8 rounded-2xl border border-border shadow-lg hover:shadow-2xl transition-all duration-300 relative overflow-hidden group"
            >
                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-20 transition-opacity">
                    <Code size={120} />
                </div>
                
                <h3 className="text-2xl font-bold text-text-primary mb-6 flex items-center gap-2">
                    <span className="p-2 bg-accent/10 rounded-lg text-accent"><Code size={24}/></span>
                    My Journey
                </h3>
                
                <p className="text-text-secondary mb-4 leading-relaxed relative z-10">
                    I started my journey with a strong foundation in Computer Science and quickly moved into 
                    hands-on development. Through internships at <strong className="text-accent">Arcite</strong> and <strong className="text-accent">CodSoft</strong>, 
                    I've gained real-world experience in building responsive web applications and solving 
                    complex technical challenges.
                </p>
                <p className="text-text-secondary leading-relaxed relative z-10">
                    I love turning logic into beautiful, functional code. Whether it's frontend magic with React 
                    or backend logic with Python/Django, I enjoy the entire process.
                </p>
            </motion.div>
            
            {/* Right Card: Personal Details */}
            <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                whileHover={{ y: -10 }}
                className="bg-bg-card p-8 rounded-2xl border border-border shadow-lg hover:shadow-2xl transition-all duration-300 relative overflow-hidden group"
            >
                 <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-20 transition-opacity">
                    <User size={120} />
                </div>

                <h3 className="text-2xl font-bold text-text-primary mb-6 flex items-center gap-2">
                    <span className="p-2 bg-purple-500/10 rounded-lg text-purple-500"><User size={24}/></span>
                    Personal Info
                </h3>
                
                <div className="space-y-4 relative z-10">
                    {[
                        { label: "Name", value: "Joel P Joseph", icon: User },
                        { label: "Email", value: "joelpjoseph3@gmail.com", icon: Mail },
                        { label: "Phone", value: "+91 756106090", icon: Phone },
                        { label: "Location", value: "Kollam, Kerala, India", icon: MapPin },
                        { label: "Education", value: "B.Tech (CSE)", icon: Calendar },
                    ].map((item, idx) => (
                        <div key={idx} className="flex items-center gap-4 p-3 rounded-lg hover:bg-bg-secondary transition-colors">
                            <div className="p-2 bg-bg-secondary rounded-full text-accent shadow-sm">
                                <item.icon size={18} />
                            </div>
                            <div>
                                <span className="block text-text-secondary text-xs uppercase tracking-wider">{item.label}</span>
                                <span className="block text-text-primary font-medium">{item.value}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
