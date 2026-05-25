import React from 'react';
import { Mail, Heart } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const Github = ({ size = 20, className = "" }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const Linkedin = ({ size = 20, className = "" }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);


const Footer = () => {
  const handleLinkClick = (e, href) => {
    e.preventDefault();
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const offsetTop = targetElement.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth',
      });
    }
  };

  return (
    <footer className="bg-[#04060b] border-t border-slate-900 py-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Upper layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-slate-900">
          
          {/* Column 1: Logo and tagline */}
          <div className="md:col-span-5 text-left space-y-3">
            <a 
              href="#home" 
              onClick={(e) => handleLinkClick(e, '#home')}
              className="flex items-center space-x-2 text-lg font-bold tracking-tight text-white"
            >
              <span>Hariom</span>
              <span className="text-gradient">Kushwah</span>
              <span className="h-1.5 w-1.5 rounded-full bg-gradient-primary"></span>
            </a>
            <p className="text-slate-400 text-xs sm:text-sm max-w-sm leading-relaxed">
              Software Engineer & MERN Stack Developer. Engineering performant, fully responsive applications with clean reusable architectures.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="md:col-span-4 text-left space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-300">Quick Navigation</h4>
            <div className="grid grid-cols-2 gap-2 text-xs sm:text-sm">
              {[
                { name: 'Home', href: '#home' },
                { name: 'Skills', href: '#skills' },
                { name: 'Projects', href: '#projects' },
                { name: 'About', href: '#about' },
                { name: 'Contact', href: '#contact' },
              ].map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="text-slate-400 hover:text-white transition-colors py-0.5"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Column 3: Contact & socials */}
          <div className="md:col-span-3 text-left space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-300">Connect</h4>
            <div className="flex items-center space-x-3">
              <a 
                href={personalInfo.socials.github} 
                target="_blank" 
                rel="noreferrer"
                className="p-2 rounded-xl bg-slate-900 border border-slate-850 text-slate-400 hover:text-white hover:border-slate-700 hover:bg-slate-850 transition-all"
                aria-label="GitHub Profile"
              >
                <Github size={16} />
              </a>
              <a 
                href={personalInfo.socials.linkedin} 
                target="_blank" 
                rel="noreferrer"
                className="p-2 rounded-xl bg-slate-900 border border-slate-850 text-slate-400 hover:text-white hover:border-slate-700 hover:bg-slate-850 transition-all"
                aria-label="LinkedIn Profile"
              >
                <Linkedin size={16} />
              </a>
              <a 
                href={`mailto:${personalInfo.socials.email}`}
                className="p-2 rounded-xl bg-slate-900 border border-slate-850 text-slate-400 hover:text-white hover:border-slate-700 hover:bg-slate-850 transition-all"
                aria-label="Email Address"
              >
                <Mail size={16} />
              </a>
            </div>
            <div className="text-[11px] text-slate-500 font-mono pt-1">
              <span>{personalInfo.socials.location}</span>
            </div>
          </div>

        </div>

        {/* Lower layout (Copyright) */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-8 text-[11px] sm:text-xs text-slate-500 font-medium gap-4">
          <div>
            &copy; {new Date().getFullYear()} Hariom Kushwah. All rights reserved.
          </div>
          <div className="flex items-center gap-1">
            <span>Built with React & Tailwind</span>
            <Heart size={10} className="text-red-500 animate-pulse fill-red-500" />
            <span>in Gurgaon, IN</span>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
