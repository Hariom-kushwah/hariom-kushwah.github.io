import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, FileText } from 'lucide-react';

const Navbar = ({ activeSection }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setIsOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const offsetTop = targetElement.offsetTop - 80; // 80px navbar height offset
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth',
      });
    }
  };


  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
      isScrolled ? 'glass-nav py-4 shadow-lg' : 'bg-transparent py-6'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo Name */}
          <a 
            href="#home" 
            onClick={(e) => handleLinkClick(e, '#home')}
            className="flex items-center space-x-2 text-xl font-bold tracking-tight text-white hover:opacity-90 transition-opacity"
          >
            <span>Hariom</span>
            <span className="text-gradient">Kushwah</span>
            <span className="h-2 w-2 rounded-full bg-gradient-primary"></span>
          </a>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex items-center space-x-8">
            <div className="flex space-x-6">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.substring(1);
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className={`relative text-sm font-medium transition-colors duration-200 py-1 ${
                      isActive 
                        ? 'text-white font-semibold' 
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {link.name}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 w-full h-[2px] rounded-full bg-gradient-primary" />
                    )}
                  </a>
                );
              })}
            </div>

            {/* Resume Button */}
            <a
              href="/resume.pdf"
              download="Hariom_Kushwah_Resume.pdf"
              className="flex items-center gap-2 px-5 py-2 rounded-full text-xs font-semibold tracking-wide text-white border border-slate-700 hover:border-transparent hover:bg-gradient-primary transition-all duration-300 ease-out shadow-sm shadow-purple-500/10 active:scale-95"
            >
              <FileText size={14} />
              <span>Resume</span>
              <ArrowUpRight size={12} className="opacity-70" />
            </a>
          </div>

          {/* Mobile Hamburguer Toggle */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-400 hover:text-white focus:outline-none p-1.5 rounded-lg border border-slate-800 hover:border-slate-700 bg-slate-900/30"
              aria-label="Toggle navigation menu"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      <div className={`md:hidden fixed inset-0 top-[72px] z-40 bg-darkBg/95 backdrop-blur-md transition-all duration-300 ease-in-out ${
        isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}>
        <div className="px-6 py-8 flex flex-col space-y-6">
          <div className="flex flex-col space-y-4">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className={`text-lg font-medium transition-colors duration-200 py-2 border-b border-slate-800/50 ${
                    isActive ? 'text-white font-semibold' : 'text-slate-400'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </div>

          <a
            href="/resume.pdf"
            download="Hariom_Kushwah_Resume.pdf"
            onClick={() => setIsOpen(false)}
            className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl text-sm font-semibold text-white bg-gradient-primary hover:opacity-95 active:scale-[0.98] transition-all"
          >
            <FileText size={16} />
            <span>Download Resume</span>
            <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
