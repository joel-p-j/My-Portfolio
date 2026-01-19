import React from 'react';
import { Heart, Linkedin, Github, Mail, ArrowUp, ExternalLink } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-bg-secondary border-t border-border relative overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 left-1/4 w-[300px] h-[300px] bg-purple-500/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[300px] h-[300px] bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="container mx-auto px-6 py-12 relative z-10">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-text-primary bg-gradient-to-r from-accent to-purple-500 bg-clip-text text-transparent">
              Joel P Joseph
            </h3>
            <p className="text-text-secondary text-sm leading-relaxed">
              Full Stack Developer passionate about creating elegant solutions to complex problems. Let's build something amazing together.
            </p>
            {/* Social Links */}
            <div className="flex gap-3">
              <a
                href="https://www.linkedin.com/in/joel-p-joseph-a465b231b/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-bg-card border border-border rounded-lg hover:border-accent hover:bg-accent/10 transition-all duration-300 group"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} className="text-text-secondary group-hover:text-accent transition-colors" />
              </a>
              <a
                href="https://github.com/joel-p-j"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-bg-card border border-border rounded-lg hover:border-accent hover:bg-accent/10 transition-all duration-300 group"
                aria-label="GitHub"
              >
                <Github size={20} className="text-text-secondary group-hover:text-accent transition-colors" />
              </a>
              <a
                href="mailto:joelp06122004@gmail.com"
                className="p-3 bg-bg-card border border-border rounded-lg hover:border-accent hover:bg-accent/10 transition-all duration-300 group"
                aria-label="Email"
              >
                <Mail size={20} className="text-text-secondary group-hover:text-accent transition-colors" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-text-primary">Quick Links</h4>
            <nav className="flex flex-col gap-2">
              {['Home', 'About', 'Skills', 'Experience', 'Projects', 'Education', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-text-secondary hover:text-accent transition-colors duration-300 text-sm flex items-center gap-2 group w-fit"
                >
                  <span className="w-0 group-hover:w-2 h-0.5 bg-accent transition-all duration-300"></span>
                  {item}
                </a>
              ))}
            </nav>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-text-primary">Get In Touch</h4>
            <p className="text-text-secondary text-sm leading-relaxed">
              Have a project in mind or want to collaborate? Feel free to reach out!
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-white rounded-lg hover:bg-accent/90 transition-all duration-300 shadow-lg hover:shadow-accent/50 group"
            >
              Let's Talk
              <ExternalLink size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent mb-6"></div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="flex items-center gap-2 text-text-secondary text-sm">
            Made by Joel P Joseph
          </p>
          <p className="text-sm text-text-secondary">
            &copy; {new Date().getFullYear()} All Rights Reserved.
          </p>
        </div>
      </div>

      {/* Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        className="absolute bottom-6 right-6 p-3 bg-accent text-white rounded-full shadow-lg hover:shadow-accent/50 hover:scale-110 transition-all duration-300 group"
        aria-label="Scroll to top"
      >
        <ArrowUp size={20} className="group-hover:-translate-y-1 transition-transform" />
      </button>
    </footer>
  );
};

export default Footer;
