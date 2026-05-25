import React from 'react';
import { ArrowUpRight, Mail, FileText } from 'lucide-react';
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
const Hero = () => {
  const scrollToProjects = (e) => {
    e.preventDefault();
    const targetElement = document.querySelector('#projects');
    if (targetElement) {
      const offsetTop = targetElement.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-darkBg"
    >
      {/* Background Floating Accent Circles */}
      <div className="absolute top-1/4 left-1/10 w-72 h-72 rounded-full bg-blue-600/10 blur-[100px] animate-pulse-slow pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 rounded-full bg-purple-600/10 blur-[130px] animate-pulse-slow pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Side Details */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left space-y-6 animate-fade-in-up">
            <span className="inline-block text-sm font-semibold tracking-wider uppercase text-blue-400 bg-blue-950/40 border border-blue-900/50 px-3.5 py-1.5 rounded-full w-fit">
              {personalInfo.greeting}
            </span>
            
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-tight">
              I'm <span className="text-gradient">{personalInfo.name}</span>
            </h1>
            
            <h2 className="text-lg sm:text-2xl font-bold text-slate-300">
              {personalInfo.title}
            </h2>
            
            <p className="text-slate-400 text-base sm:text-lg max-w-xl leading-relaxed">
              {personalInfo.summary}
            </p>

            {/* Social Coordinates */}
            <div className="flex items-center space-x-4 pt-2">
              <a 
                href={personalInfo.socials.github} 
                target="_blank" 
                rel="noreferrer"
                className="p-2.5 rounded-full bg-slate-900/80 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 hover:bg-slate-800 transition-all active:scale-95"
                aria-label="GitHub Profile"
              >
                <Github size={18} />
              </a>
              <a 
                href={personalInfo.socials.linkedin} 
                target="_blank" 
                rel="noreferrer"
                className="p-2.5 rounded-full bg-slate-900/80 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 hover:bg-slate-800 transition-all active:scale-95"
                aria-label="LinkedIn Profile"
              >
                <Linkedin size={18} />
              </a>
              <a 
                href={`mailto:${personalInfo.socials.email}`}
                className="p-2.5 rounded-full bg-slate-900/80 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 hover:bg-slate-800 transition-all active:scale-95"
                aria-label="Email Contact"
              >
                <Mail size={18} />
              </a>
            </div>

            {/* Buttons Row */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
              <a
                href="/resume.pdf"
                download="Hariom_Kushwah_Resume.pdf"
                className="flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-white bg-gradient-primary hover:opacity-95 hover:shadow-lg hover:shadow-purple-500/20 active:scale-[0.98] transition-all"
              >
                <FileText size={16} />
                <span>Download Resume</span>
              </a>
              
              <a
                href="#projects"
                onClick={scrollToProjects}
                className="flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-slate-300 border border-slate-800 hover:border-slate-700 hover:text-white hover:bg-slate-900/50 active:scale-[0.98] transition-all"
              >
                <span>View Projects</span>
                <ArrowUpRight size={16} className="opacity-75" />
              </a>
            </div>
          </div>

          {/* Right Side - Glowing Circular Profile Representation */}
          <div className="lg:col-span-5 flex justify-center items-center relative">
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96 flex items-center justify-center animate-fade-in">
              {/* Outer Glowing Circle Rings */}
              <div className="absolute inset-0 rounded-full border border-blue-500/20 animate-spin-slow pointer-events-none" style={{ animationDuration: '25s' }} />
              <div className="absolute inset-4 rounded-full border border-dashed border-purple-500/20 animate-spin-slow pointer-events-none" style={{ animationDuration: '15s', animationDirection: 'reverse' }} />
              <div className="absolute inset-10 rounded-full bg-gradient-to-tr from-blue-600/10 to-purple-600/10 blur-xl pointer-events-none" />

              {/* Central Premium Graphic Avatar Wrapper */}
              <div className="relative w-60 h-60 sm:w-68 sm:h-68 md:w-80 md:h-80 rounded-full overflow-hidden border-2 border-slate-800/80 bg-slate-950/90 shadow-2xl flex items-center justify-center glass group hover:border-slate-700/80 transition-all duration-500">
                
                {/* Simulated Developer Avatar Artwork inside */}
                <svg viewBox="0 0 200 200" className="w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 text-slate-400 transition-transform duration-700 group-hover:scale-105">
                  <defs>
                    <linearGradient id="avatarGlow" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#3b82f6" />
                      <stop offset="100%" stopColor="#8b5cf6" />
                    </linearGradient>
                    <clipPath id="circleClip">
                      <circle cx="100" cy="100" r="85" />
                    </clipPath>
                  </defs>
                  
                  {/* Background grid representation */}
                  <g opacity="0.1">
                    <line x1="0" y1="50" x2="200" y2="50" stroke="currentColor" strokeWidth="0.5" />
                    <line x1="0" y1="100" x2="200" y2="100" stroke="currentColor" strokeWidth="0.5" />
                    <line x1="0" y1="150" x2="200" y2="150" stroke="currentColor" strokeWidth="0.5" />
                    <line x1="50" y1="0" x2="50" y2="200" stroke="currentColor" strokeWidth="0.5" />
                    <line x1="100" y1="0" x2="100" y2="200" stroke="currentColor" strokeWidth="0.5" />
                    <line x1="150" y1="0" x2="150" y2="200" stroke="currentColor" strokeWidth="0.5" />
                  </g>

                  {/* Tech Floating Icons representations inside avatar */}
                  <circle cx="45" cy="65" r="10" fill="#0f172a" stroke="url(#avatarGlow)" strokeWidth="1" opacity="0.75" />
                  <text x="45" y="69" fontSize="10" fill="#3b82f6" textAnchor="middle" fontFamily="monospace" fontWeight="bold">&lt;&gt;</text>

                  <circle cx="155" cy="80" r="12" fill="#0f172a" stroke="url(#avatarGlow)" strokeWidth="1" opacity="0.75" />
                  <text x="155" y="84" fontSize="12" fill="#a855f7" textAnchor="middle" fontFamily="monospace" fontWeight="bold">&#123;&#125;</text>
                  
                  {/* Floating particles */}
                  <circle cx="100" cy="30" r="2" fill="#8b5cf6" className="animate-pulse" />
                  <circle cx="140" cy="160" r="3" fill="#3b82f6" className="animate-pulse" />
                  <circle cx="50" cy="150" r="2" fill="#a855f7" className="animate-pulse" />

                  {/* Stylized Developer Character Body & Screen */}
                  <g clipPath="url(#circleClip)">
                    {/* Head */}
                    <circle cx="100" cy="85" r="26" fill="#1e293b" stroke="#334155" strokeWidth="2" />
                    {/* Hair */}
                    <path d="M74 85 C 74 58, 126 58, 126 85 C 120 70, 80 70, 74 85 Z" fill="#0f172a" />
                    {/* Glasses */}
                    <rect x="83" y="80" width="14" height="8" rx="2" fill="none" stroke="url(#avatarGlow)" strokeWidth="2" />
                    <rect x="103" y="80" width="14" height="8" rx="2" fill="none" stroke="url(#avatarGlow)" strokeWidth="2" />
                    <line x1="97" y1="84" x2="103" y2="84" stroke="url(#avatarGlow)" strokeWidth="2" />
                    {/* Smile */}
                    <path d="M94 99 Q100 105 106 99" fill="none" stroke="#64748b" strokeWidth="1.5" strokeLinecap="round" />
                    
                    {/* Body */}
                    <path d="M55 170 C 55 130, 145 130, 145 170 Z" fill="#1e293b" stroke="#334155" strokeWidth="2" />
                    {/* Laptop Screen glow shape */}
                    <polygon points="65,195 135,195 125,150 75,150" fill="url(#avatarGlow)" opacity="0.15" />
                    {/* Neck / Collar */}
                    <path d="M92 133 L100 142 L108 133" fill="none" stroke="#475569" strokeWidth="2" />
                  </g>
                </svg>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
