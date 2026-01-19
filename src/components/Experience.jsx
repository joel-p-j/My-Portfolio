import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, Award } from 'lucide-react';
import { experiences } from '../data/experiences';

const Experience = () => {
  return (
    <section id="experience" className="py-20 bg-bg-secondary relative overflow-hidden">
       {/* Background Decor */}
       <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-2">Professional Experience</h2>
          <div className="w-20 h-1 bg-accent mx-auto rounded-full mb-4"></div>
          <p className="text-text-secondary max-w-2xl mx-auto">
            My journey in the tech industry, building real-world applications and solving complex problems.
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ y: -5 }}
              className="bg-bg-card p-8 rounded-2xl border border-border shadow-lg hover:shadow-2xl transition-all duration-300 relative overflow-hidden group"
            >
              {/* Decorative Corner */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-accent/5 rounded-bl-full transition-all group-hover:w-32 group-hover:h-32" />
              
              {/* Type Badge */}
              <div className="absolute top-6 right-6 z-10">
                <span className="px-3 py-1 bg-accent/10 text-accent text-xs font-bold rounded-full border border-accent/20">
                  {exp.type}
                </span>
              </div>

              {/* Icon */}
              <div className="relative z-10 w-14 h-14 bg-accent/10 border-2 border-accent/30 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                <Briefcase size={26} className="text-accent" />
              </div>

              {/* Content */}
              <div className="relative z-10">
                <h3 className="text-2xl font-bold text-text-primary mb-2 group-hover:text-accent transition-colors">
                  {exp.role}
                </h3>
                <h4 className="text-lg text-accent font-semibold mb-4">{exp.company}</h4>
                
                <div className="flex flex-wrap gap-4 mb-6 text-sm text-text-secondary">
                  <div className="flex items-center gap-2">
                    <Calendar size={16} className="text-accent" />
                    <span>{exp.duration}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin size={16} className="text-accent" />
                    <span>{exp.location}</span>
                  </div>
                </div>
                
                <ul className="space-y-2 text-text-secondary mb-6">
                  {exp.description.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Award size={16} className="text-accent mt-1 flex-shrink-0" />
                      <span className="text-sm leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Skills Tags */}
                <div className="flex flex-wrap gap-2">
                  {exp.skills.map((skill, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-bg-secondary text-text-secondary text-xs rounded-full border border-border group-hover:border-accent/30 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
