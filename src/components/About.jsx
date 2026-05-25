import React from 'react';
import { Award, GraduationCap, Briefcase, CheckCircle2 } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

const About = () => {
  return (
    <section id="about" className="py-20 bg-slate-950/20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            About <span className="text-gradient">Me</span>
          </h2>
          <div className="h-1 w-12 bg-gradient-primary rounded-full mx-auto mt-4" />
          <p className="text-slate-400 mt-4 text-base sm:text-lg">
            My career journey, educational background, and what drives my passion for software engineering.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Biography Journey */}
          <div className="lg:col-span-6 flex flex-col space-y-6 text-left">
            <h3 className="text-2xl font-bold text-white flex items-center gap-2">
              <span>My Journey & Vision</span>
              <span className="h-[1px] flex-grow bg-slate-800 ml-4"></span>
            </h3>
            
            <p className="text-slate-300 leading-relaxed">
              Hello! I'm <strong className="text-slate-100">Hariom Kushwah</strong>, a passionate software engineer specializing in MERN Stack development. My journey in technology started with a fascination for understanding how software structures operate, leading me to pursue engineering where I developed deep roots in system design, algorithms, and modular coding.
            </p>

            <p className="text-slate-300 leading-relaxed">
              I focus on engineering scalable, performant web applications that load quickly, comply with modern responsiveness metrics, and provide clean user experiences. Over the course of my academic and practical exploration, I have built several high-quality applications integrating standard backend systems, robust database management, and intelligent API endpoints.
            </p>

            <p className="text-slate-300 leading-relaxed">
              Beyond core web technologies, I maintain a strong interest in **AI-powered software solutions** and modern system architectures, exploring how large language models and smart tools can optimize developmental speeds and application logic.
            </p>

            {/* Quick bullets representing core mindset */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {[
                "MERN Stack Mastery",
                "Strong DSA Foundations",
                "Analytical Problem Solver",
                "AI-driven Refactoring Core",
                "Clean Reusable Components",
                "SEO & Performance Focus"
              ].map((bullet, index) => (
                <div key={index} className="flex items-center gap-2 text-slate-300">
                  <CheckCircle2 size={16} className="text-blue-500 flex-shrink-0" />
                  <span className="text-sm font-medium">{bullet}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Statistics Grid & Timeline Cards */}
          <div className="lg:col-span-6 space-y-8">
            
            {/* Grid statistics highlights */}
            <div className="grid grid-cols-2 gap-4">
              {personalInfo.stats.map((stat, index) => (
                <div 
                  key={index} 
                  className="glass p-5 rounded-2xl text-center hover:-translate-y-1.5 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/5 group"
                >
                  <span className="block text-3xl sm:text-4xl font-extrabold text-gradient group-hover:scale-105 transition-transform duration-300">
                    {stat.value}
                  </span>
                  <span className="block text-xs sm:text-sm text-slate-400 font-medium mt-1">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Timeline details (Education & Internships) */}
            <div className="space-y-4">
              <h4 className="text-lg font-bold text-white flex items-center gap-2 text-left">
                <GraduationCap size={18} className="text-purple-400" />
                <span>Education</span>
              </h4>
              
              {personalInfo.education.map((edu, index) => (
                <div 
                  key={index}
                  className="glass p-5 rounded-2xl text-left border-l-4 border-l-purple-500 hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="flex justify-between items-start flex-wrap gap-2">
                    <h5 className="font-bold text-white text-base">{edu.degree}</h5>
                    <span className="text-xs px-2.5 py-1 rounded-full bg-purple-950/40 text-purple-400 border border-purple-900/40 font-semibold">{edu.duration}</span>
                  </div>
                  <p className="text-slate-400 text-sm mt-1">{edu.institution}</p>
                  <p className="text-slate-400 text-xs mt-2 italic">{edu.details}</p>
                </div>
              ))}

              <h4 className="text-lg font-bold text-white flex items-center gap-2 pt-2 text-left">
                <Briefcase size={18} className="text-blue-400" />
                <span>Experience Journey</span>
              </h4>

              {personalInfo.experience.map((exp, index) => (
                <div 
                  key={index}
                  className="glass p-5 rounded-2xl text-left border-l-4 border-l-blue-500 hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="flex justify-between items-start flex-wrap gap-2">
                    <h5 className="font-bold text-white text-base">{exp.role}</h5>
                    <span className="text-xs px-2.5 py-1 rounded-full bg-blue-950/40 text-blue-400 border border-blue-900/40 font-semibold">{exp.duration}</span>
                  </div>
                  <p className="text-slate-400 text-sm mt-1">{exp.company}</p>
                  <p className="text-slate-400 text-xs mt-2 leading-relaxed">{exp.details}</p>
                </div>
              ))}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
