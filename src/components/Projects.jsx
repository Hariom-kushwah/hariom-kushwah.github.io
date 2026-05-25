import React, { useState, useEffect, useRef } from 'react';
import { ExternalLink, Code2, BookOpen, Sun, Key, ShieldCheck, AppWindow } from 'lucide-react';
import { projectsData } from '../data/portfolioData';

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


const Projects = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [visibleProjects, setVisibleProjects] = useState([]);
  const sectionRef = useRef(null);

  const categories = ['All', 'Fullstack', 'Frontend', 'AI & Tools'];

  useEffect(() => {
    const filtered = activeCategory === 'All'
      ? projectsData
      : projectsData.filter(project => project.category === activeCategory);
    setVisibleProjects(filtered);
  }, [activeCategory]);

  // Render high-fidelity SVG/CSS mockup graphics representing projects instead of missing files
  const renderProjectMockup = (projectId) => {
    switch (projectId) {
      case 'edumatrix':
        return (
          <div className="relative w-full h-full bg-slate-950 flex flex-col justify-between p-4 font-sans select-none overflow-hidden">
            {/* Nav mockup */}
            <div className="flex justify-between items-center border-b border-slate-900 pb-2">
              <div className="flex items-center gap-1.5">
                <BookOpen size={14} className="text-blue-500" />
                <span className="text-[10px] font-bold tracking-wider text-slate-300">EDUMATRIX</span>
              </div>
              <div className="h-1.5 w-12 rounded bg-slate-900" />
            </div>
            {/* Main content mockup */}
            <div className="grid grid-cols-12 gap-2 my-2 flex-grow items-center">
              <div className="col-span-8 space-y-1 text-left">
                <div className="h-2 w-full rounded bg-blue-500/20" />
                <div className="h-2 w-5/6 rounded bg-slate-900" />
                <div className="h-2 w-3/4 rounded bg-slate-900" />
                <div className="h-3 w-16 rounded bg-gradient-primary mt-2" />
              </div>
              <div className="col-span-4 h-16 w-full rounded border border-slate-900 bg-slate-900/30 flex items-center justify-center relative">
                <div className="absolute inset-0 bg-blue-500/5 animate-pulse" />
                <span className="text-[10px] text-blue-400 font-bold font-mono">VIDEO.MP4</span>
              </div>
            </div>
            {/* Footer metrics */}
            <div className="flex gap-2 justify-start border-t border-slate-900 pt-2">
              <div className="h-2.5 w-8 rounded-full bg-slate-900" />
              <div className="h-2.5 w-10 rounded-full bg-slate-900" />
            </div>
          </div>
        );
      case 'cartify':
        return (
          <div className="relative w-full h-full bg-slate-950 flex flex-col justify-between p-4 font-sans select-none overflow-hidden">
            <div className="flex justify-between items-center border-b border-slate-900 pb-2">
              <span className="text-[10px] font-bold text-purple-400">CARTIFY SHOP</span>
              <div className="h-4 w-4 rounded-full bg-purple-500/10 flex items-center justify-center">
                <span className="text-[8px] text-purple-400 font-bold">🛒</span>
              </div>
            </div>
            {/* Products grids */}
            <div className="grid grid-cols-3 gap-2 my-2 flex-grow">
              {[1, 2, 3].map((i) => (
                <div key={i} className="rounded border border-slate-900 p-1 bg-slate-900/10 flex flex-col justify-between">
                  <div className="h-8 w-full bg-purple-500/10 rounded flex items-center justify-center text-[10px] text-purple-400">🎒</div>
                  <div className="h-1.5 w-full bg-slate-900 rounded mt-1.5" />
                  <div className="h-1.5 w-2/3 bg-slate-900 rounded mt-1" />
                </div>
              ))}
            </div>
            <div className="h-3 w-full bg-slate-900 rounded-md flex items-center justify-center">
              <div className="h-1 w-1/3 bg-purple-500 rounded" />
            </div>
          </div>
        );
      case 'devdetection':
        return (
          <div className="relative w-full h-full bg-slate-950 flex flex-col justify-between p-4 font-mono select-none overflow-hidden">
            <div className="flex justify-between items-center border-b border-slate-900 pb-2">
              <div className="flex items-center gap-1.5">
                <Code2 size={12} className="text-emerald-500" />
                <span className="text-[9px] text-emerald-400 font-semibold">DEV_DETECTION v1.0</span>
              </div>
              <span className="text-[8px] px-1 rounded bg-emerald-950 text-emerald-400 border border-emerald-900">AI ACTIVE</span>
            </div>
            {/* Code logs */}
            <div className="text-left text-[8px] text-emerald-500/80 space-y-1 my-2 flex-grow">
              <div>&gt; Scanning local environment...</div>
              <div className="text-purple-400">&gt; Detected React.js / Node / Vite / Tailwind</div>
              <div className="text-blue-400">&gt; Prompting OpenAI endpoint for audit...</div>
              <div className="h-1.5 w-full bg-emerald-500/20 animate-pulse rounded" />
            </div>
            <div className="flex justify-between text-[8px] text-slate-500">
              <span>EST: 0.2ms</span>
              <span>100% OK</span>
            </div>
          </div>
        );
      case 'antigravity':
        return (
          <div className="relative w-full h-full bg-slate-950 flex flex-col justify-between p-4 font-sans select-none overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full bg-indigo-500/10 blur-xl animate-pulse" />
            <div className="flex justify-between items-center border-b border-slate-900 pb-2 z-10">
              <span className="text-[10px] font-bold text-indigo-400">ANTIGRAVITY</span>
              <ShieldCheck size={12} className="text-indigo-400" />
            </div>
            {/* Sleek dashboard layout representation */}
            <div className="my-2 flex-grow flex items-center justify-center relative z-10">
              <div className="glass p-2.5 rounded-xl border border-indigo-500/20 text-center w-full max-w-[140px] transform hover:scale-105 transition-transform duration-300">
                <div className="text-[9px] text-slate-400 font-medium">SYSTEM CORE</div>
                <div className="text-[14px] font-bold text-white leading-tight">ACTIVE</div>
                <div className="h-1 w-12 bg-gradient-primary rounded-full mx-auto mt-1" />
              </div>
            </div>
            <div className="h-1 w-full bg-indigo-500/20 rounded" />
          </div>
        );
      case 'weatherapp':
        return (
          <div className="relative w-full h-full bg-slate-950 flex flex-col justify-between p-4 font-sans select-none overflow-hidden">
            <div className="flex justify-between items-center border-b border-slate-900 pb-2">
              <span className="text-[10px] font-bold text-amber-500">SKYCAST WEATHER</span>
              <Sun size={14} className="text-amber-500 animate-spin" style={{ animationDuration: '8s' }} />
            </div>
            {/* Chart illustration */}
            <div className="flex-grow flex items-center justify-between gap-1 my-3 px-2">
              <div className="h-8 w-3 bg-slate-900 rounded-t flex items-end"><div className="h-3 w-full bg-amber-500/60 rounded-t" /></div>
              <div className="h-12 w-3 bg-slate-900 rounded-t flex items-end"><div className="h-8 w-full bg-amber-500 rounded-t" /></div>
              <div className="h-10 w-3 bg-slate-900 rounded-t flex items-end"><div className="h-6 w-full bg-amber-500/80 rounded-t" /></div>
              <div className="h-6 w-3 bg-slate-900 rounded-t flex items-end"><div className="h-2 w-full bg-amber-500/40 rounded-t" /></div>
              <div className="text-left flex-grow pl-3 flex flex-col justify-center">
                <span className="text-lg font-bold text-white leading-none">28°C</span>
                <span className="text-[8px] text-slate-400">Gwalior, IN</span>
              </div>
            </div>
            <div className="h-1.5 w-full bg-slate-900 rounded" />
          </div>
        );
      case 'passwordgen':
        return (
          <div className="relative w-full h-full bg-slate-950 flex flex-col justify-between p-4 font-mono select-none overflow-hidden">
            <div className="flex justify-between items-center border-b border-slate-900 pb-2">
              <span className="text-[9px] text-sky-400 font-bold">SECURE_GEN // KEY</span>
              <Key size={12} className="text-sky-400" />
            </div>
            {/* Password block representation */}
            <div className="my-2 flex-grow flex flex-col justify-center space-y-2">
              <div className="rounded border border-sky-500/30 bg-sky-950/20 p-1.5 text-center relative overflow-hidden">
                <span className="text-[9px] text-sky-300 font-bold">aK8$9!LpQ2z#vX</span>
                <div className="absolute top-0 right-0 h-full w-4 bg-sky-500/10 flex items-center justify-center"><span className="text-[7px]">📋</span></div>
              </div>
              <div className="h-1 w-full bg-emerald-500 rounded-full" />
              <div className="text-left text-[7px] text-slate-500">ENTROPY STRENGTH: VERY STRONG</div>
            </div>
            <div className="h-1 w-full bg-slate-900 rounded" />
          </div>
        );
      default:
        return (
          <div className="w-full h-full bg-slate-950 flex items-center justify-center p-4">
            <AppWindow className="text-slate-500" size={32} />
          </div>
        );
    }
  };

  return (
    <section id="projects" ref={sectionRef} className="py-20 bg-slate-950/20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <div className="h-1 w-12 bg-gradient-primary rounded-full mx-auto mt-4" />
          <p className="text-slate-400 mt-4 text-base sm:text-lg">
            A selection of key applications I have designed and deployed. Use the filters to categorize by stacks.
          </p>
        </div>

        {/* Project Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12 max-w-lg mx-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-xs font-semibold tracking-wide border transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-gradient-primary text-white border-transparent shadow-md shadow-purple-500/10'
                  : 'bg-slate-900/40 text-slate-400 border-slate-800/80 hover:border-slate-700 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleProjects.map((project) => (
            <div
              key={project.id}
              className="glass rounded-2xl overflow-hidden border border-slate-800 flex flex-col hover:-translate-y-1.5 hover:shadow-xl hover:shadow-purple-500/5 transition-all duration-300 hover:border-slate-750 group"
            >
              {/* Graphic Screen Mockup Frame */}
              <div className="relative h-44 w-full border-b border-slate-900 bg-slate-950 overflow-hidden flex items-center justify-center">
                {/* Visual rendering inside */}
                {renderProjectMockup(project.image)}
                {/* Zoom overlay on hover */}
                <div className="absolute inset-0 bg-slate-950/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4 z-20">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded-full bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700 hover:scale-115 transition-all"
                    aria-label={`View code on GitHub`}
                  >
                    <Github size={16} />
                  </a>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded-full bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700 hover:scale-115 transition-all"
                    aria-label={`View live demo`}
                  >
                    <ExternalLink size={16} />
                  </a>
                </div>
              </div>

              {/* Card Details */}
              <div className="p-6 flex-grow flex flex-col justify-between text-left space-y-4">
                <div className="space-y-2">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 bg-slate-900 border border-slate-800 px-2.5 py-1 rounded-full">
                    {project.category}
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-white group-hover:text-gradient transition-all duration-300">
                      {project.title}
                    </h3>
                    <p className="text-[11px] text-slate-400 font-medium">
                      {project.subtitle}
                    </p>
                  </div>
                  <p className="text-slate-300 text-xs sm:text-sm leading-relaxed line-clamp-3">
                    {project.description}
                  </p>
                </div>

                <div className="space-y-4">
                  {/* Badges */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] font-semibold text-slate-300 bg-slate-900 border border-slate-850 px-2 py-0.5 rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Quick CTAs on Card */}
                  <div className="flex items-center gap-3 pt-1.5 border-t border-slate-900/50">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors py-1 font-medium"
                    >
                      <Github size={14} />
                      <span>Code</span>
                    </a>
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1.5 text-xs text-gradient font-bold transition-opacity hover:opacity-85 py-1"
                    >
                      <ExternalLink size={14} className="text-blue-500" />
                      <span>Live Demo</span>
                    </a>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Projects;
