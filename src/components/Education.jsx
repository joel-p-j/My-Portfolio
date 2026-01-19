import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, MapPin } from 'lucide-react';

const Education = () => {
  return (
    <section id="education" className="py-20 bg-bg-secondary">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-2">Education</h2>
          <div className="w-20 h-1 bg-accent mx-auto rounded-full"></div>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-bg-card p-8 rounded-2xl border border-border shadow-lg flex flex-col md:flex-row gap-6 items-center md:items-start text-center md:text-left hover:border-accent/50 transition-all duration-300"
          >
            <div className="p-4 bg-bg-secondary rounded-full border border-border shrink-0">
              <GraduationCap size={32} className="text-accent" />
            </div>
            
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-text-primary mb-2">Bachelor of Technology (Computer Science)</h3>
              <h4 className="text-lg text-text-secondary mb-4">Baselios Mathews II College of Engineering (BMCE)</h4>
              
              <div className="flex flex-col md:flex-row md:justify-between gap-4 text-text-secondary text-sm md:text-base border-t border-border pt-4">
                <span className="flex items-center justify-center md:justify-start gap-2">
                   Duration: <span className="text-text-primary font-medium">2021 – 2025</span>
                </span>
                <span className="flex items-center justify-center md:justify-start gap-2">
                   CGPA: <span className="text-accent font-bold">7.34</span>
                </span>
                <span className="flex items-center justify-center md:justify-start gap-2">
                   <MapPin size={16} /> Kollam, India
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Education;
