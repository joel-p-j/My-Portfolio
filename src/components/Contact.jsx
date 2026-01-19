import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });
    const [showSuccess, setShowSuccess] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        
        // Create FormData object
        const googleFormData = new FormData();
        googleFormData.append('entry.1080477226', formData.name);
        googleFormData.append('entry.1752288574', formData.email);
        googleFormData.append('entry.1161992135', formData.message);

        // Submit to Google Form
        fetch('https://docs.google.com/forms/u/0/d/e/1FAIpQLSfeFBIktyHccI2_MW_dr6azJwtPWx9qy7LfIgd-ZpUBN_5oFA/formResponse', {
            method: 'POST',
            body: googleFormData,
            mode: 'no-cors'
        }).then(() => {
            // Show success message
            setShowSuccess(true);
            // Reset form
            setFormData({ name: '', email: '', message: '' });
            // Hide success message after 5 seconds
            setTimeout(() => setShowSuccess(false), 5000);
        }).catch(() => {
            // Show success message even on catch (no-cors mode)
            setShowSuccess(true);
            setFormData({ name: '', email: '', message: '' });
            setTimeout(() => setShowSuccess(false), 5000);
        });
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

  return (
    <section id="contact" className="py-20 bg-bg-secondary relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-accent/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-2">Get In Touch</h2>
          <div className="w-20 h-1 bg-accent mx-auto mb-6 rounded-full"></div>
          <p className="text-text-secondary max-w-2xl mx-auto">
            I'm currently looking for new opportunities. Whether you have a question or just want to say hi, 
            I'll try my best to get back to you!
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            {[
                { icon: Mail, label: "Email", value: "joelpjoseph3@gmail.com", href: "mailto:joelpjoseph3@gmail.com" },
                { icon: Phone, label: "Phone", value: "+91 756106090", href: "tel:+91756106090" },
                { icon: MapPin, label: "Location", value: "Kollam, Kerala, India", href: null }
            ].map((item, index) => (
                <motion.div 
                    key={index}
                    whileHover={{ scale: 1.02 }}
                    className="bg-bg-card p-6 rounded-2xl border border-border shadow-lg flex items-center gap-4 hover:border-accent/50 transition-colors duration-300 group"
                >
                    <div className="bg-bg-secondary p-4 rounded-full border border-border group-hover:bg-accent/10 transition-colors">
                        <item.icon className="text-accent" size={24} />
                    </div>
                    <div>
                        <h3 className="text-text-secondary text-sm font-medium">{item.label}</h3>
                        {item.href ? (
                            <a href={item.href} className="text-text-primary text-lg font-bold hover:text-accent transition-colors">
                                {item.value}
                            </a>
                        ) : (
                            <p className="text-text-primary text-lg font-bold">{item.value}</p>
                        )}
                    </div>
                </motion.div>
            ))}
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-bg-card p-8 rounded-2xl border border-border shadow-2xl relative"
          >
             <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent rounded-2xl pointer-events-none"></div>

            <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
              {[
                { id: "name", label: "Your Name", type: "text", placeholder: "John Doe" },
                { id: "email", label: "Your Email", type: "email", placeholder: "john@example.com" }
              ].map((field) => (
                 <div key={field.id}>
                    <label htmlFor={field.id} className="block text-text-secondary mb-2 text-sm font-medium">{field.label}</label>
                    <input
                      type={field.type}
                      id={field.id}
                      name={field.id}
                      value={formData[field.id]}
                      onChange={handleChange}
                      required
                      className="w-full bg-bg-secondary border border-border rounded-lg px-4 py-3 text-text-primary focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all placeholder:text-text-secondary/50"
                      placeholder={field.placeholder}
                    />
                  </div>
              ))}
              
              <div>
                <label htmlFor="message" className="block text-text-secondary mb-2 text-sm font-medium">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="4"
                  className="w-full bg-bg-secondary border border-border rounded-lg px-4 py-3 text-text-primary focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all resize-none placeholder:text-text-secondary/50"
                  placeholder="How can I help you?"
                ></textarea>
              </div>
              
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full bg-accent text-white font-bold py-4 px-6 rounded-xl hover:bg-accent-hover shadow-lg shadow-accent/25 transition-all flex items-center justify-center gap-2"
              >
                <Send size={20} />
                Send Message
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>

      {/* Success Toast Notification */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0, y: -100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -100 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed top-8 left-1/2 transform -translate-x-1/2 z-50"
          >
            <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-8 py-4 rounded-2xl shadow-2xl border border-green-400/50 flex items-center gap-4 min-w-[300px]">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 500 }}
              >
                <CheckCircle size={28} className="text-white" />
              </motion.div>
              <div>
                <h3 className="font-bold text-lg">Success!</h3>
                <p className="text-sm text-green-50">Your message has been sent successfully.</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Contact;
