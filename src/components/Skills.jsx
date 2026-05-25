import React, { useState } from 'react';
import { 
  Code, Layout, FileCode, Server, Database, Flame, GitBranch, 
  Settings, Brain, Terminal, Cpu, Blocks, Sparkles
} from 'lucide-react';
import { skillsData } from '../data/portfolioData';

const Skills = () => {
  const [activeTab, setActiveTab] = useState('All');

  const categories = ['All', 'Frontend', 'Backend', 'Database', 'Tools', 'Languages'];

  // Map icon strings in data to Lucide Components
  const renderSkillIcon = (iconName) => {
    const iconClass = "text-slate-400 group-hover:text-blue-400 transition-colors duration-300 flex-shrink-0";
    switch (iconName) {
      case 'Html': return <Code size={22} className={iconClass} />;
      case 'Css': return <Layout size={22} className={iconClass} />;
      case 'Js': return <FileCode size={22} className={iconClass} />;
      case 'React': return <Sparkles size={22} className="text-slate-400 group-hover:text-purple-400 transition-colors duration-300 flex-shrink-0 animate-pulse" />;
      case 'Tailwind': return <Layout size={22} className={iconClass} />;
      case 'Node': return <Server size={22} className={iconClass} />;
      case 'Express': return <Cpu size={22} className={iconClass} />;
      case 'Mongo': return <Database size={22} className={iconClass} />;
      case 'Firebase': return <Flame size={22} className={iconClass} />;
      case 'Git': return <GitBranch size={22} className={iconClass} />;
      case 'Api': return <Settings size={22} className={iconClass} />;
      case 'Brain': return <Brain size={22} className={iconClass} />;
      case 'Cpp': return <Terminal size={22} className={iconClass} />;
      case 'Dsa': return <Blocks size={22} className={iconClass} />;
      default: return <Code size={22} className={iconClass} />;
    }
  };

  const filteredSkills = activeTab === 'All' 
    ? skillsData 
    : skillsData.filter(skill => skill.category === activeTab);

  return (
    <section id="skills" className="py-20 bg-darkBg relative overflow-hidden">
      {/* Visual glowing aura behind */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-purple-600/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Technical <span className="text-gradient">Skills</span>
          </h2>
          <div className="h-1 w-12 bg-gradient-primary rounded-full mx-auto mt-4" />
          <p className="text-slate-400 mt-4 text-base sm:text-lg">
            A granular overview of my technical capabilities, languages, libraries, and developer utilities.
          </p>
        </div>

        {/* Tab Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12 max-w-2xl mx-auto">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveTab(category)}
              className={`px-5 py-2 rounded-full text-xs font-semibold tracking-wide border transition-all duration-300 ${
                activeTab === category
                  ? 'bg-gradient-primary text-white border-transparent shadow-md shadow-purple-500/10'
                  : 'bg-slate-900/40 text-slate-400 border-slate-800/80 hover:border-slate-700 hover:text-white'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filteredSkills.map((skill) => (
            <div
              key={skill.name}
              className="glass p-5 rounded-2xl flex flex-col justify-between hover:scale-[1.03] hover:border-slate-700/60 hover:shadow-lg hover:shadow-blue-500/5 transition-all duration-300 group"
            >
              {/* Card Header (Icon + Name) */}
              <div className="flex items-center space-x-3 mb-4">
                <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-900 flex items-center justify-center group-hover:border-slate-800 transition-all duration-300">
                  {renderSkillIcon(skill.icon)}
                </div>
                <div className="text-left">
                  <h3 className="font-bold text-slate-100 text-sm sm:text-base group-hover:text-white transition-colors">
                    {skill.name}
                  </h3>
                  <span className="text-xs text-slate-400 font-medium">
                    {skill.category}
                  </span>
                </div>
              </div>

              {/* Progress Metric Container */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-400 font-medium">Proficiency</span>
                  <span className="font-semibold text-gradient">{skill.percentage}%</span>
                </div>
                <div className="h-1.5 w-full bg-slate-950 rounded-full overflow-hidden border border-slate-900">
                  <div
                    className="h-full bg-gradient-primary rounded-full transition-all duration-1000 ease-out origin-left"
                    style={{ width: `${skill.percentage}%` }}
                  />
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;
