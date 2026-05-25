import React from 'react';
import { Download, FileText, CheckCircle, Award } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
const Resume = () => {
  return (
    <section id="resume" className="py-20 bg-darkBg relative overflow-hidden">
      {/* Background radial highlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-blue-600/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Curriculum <span className="text-gradient">Vitae</span>
          </h2>
          <div className="h-1 w-12 bg-gradient-primary rounded-full mx-auto mt-4" />
          <p className="text-slate-400 mt-4 text-base sm:text-lg">
            Review my professional qualifications or grab a copy of my resume to check offline.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Side: Summary Text & Strengths */}
          <div className="lg:col-span-6 text-left space-y-6 animate-fade-in-up">
            <h3 className="text-2xl font-bold text-white leading-tight">
              Looking for a Skilled Full-Stack Developer?
            </h3>
            
            <p className="text-slate-300 text-base leading-relaxed">
              My structured resume outlines my educational credentials in Computer Science Engineering, my hands-on internships delivering MERN-based applications, and my specialized proficiency in React, Node, and performance optimization.
            </p>

            <div className="space-y-3.5">
              {[
                "Fully compliant responsive layouts",
                "Robust database modeling with MongoDB & index optimization",
                "RESTful APIs and direct third-party API integrations (Stripe, OpenAI)",
                "Solid computer science fundamentals and modular structure codebases"
              ].map((bullet, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-slate-300">
                  <CheckCircle size={18} className="text-purple-400 mt-0.5 flex-shrink-0" />
                  <span className="text-sm font-medium leading-relaxed">{bullet}</span>
                </div>
              ))}
            </div>

            {/* Direct Big Download Trigger */}
            <div className="pt-4">
              <a
                href="/resume.pdf"
                download="Hariom_Kushwah_Resume.pdf"
                className="inline-flex items-center gap-2.5 px-8 py-4 rounded-xl font-bold text-white bg-gradient-primary hover:opacity-95 hover:shadow-lg hover:shadow-purple-500/25 active:scale-[0.98] transition-all text-sm uppercase tracking-wider"
              >
                <Download size={18} />
                <span>Download PDF Resume</span>
              </a>
            </div>
          </div>

          {/* Right Side: Resume Miniature Interactive Graphic Sheet */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="relative w-full max-w-sm sm:max-w-md group">
              {/* Glow background backing */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-primary opacity-20 blur-xl group-hover:opacity-30 transition-opacity pointer-events-none" />

              {/* Sheet container */}
              <div className="relative glass p-6 sm:p-8 rounded-2xl border border-slate-800 text-left font-sans shadow-2xl scale-95 group-hover:scale-100 transition-all duration-500 hover:border-slate-700/80 bg-slate-950/95 max-h-[480px] overflow-y-auto">
                
                {/* Simulated Header */}
                <div className="flex justify-between items-start border-b border-slate-900 pb-4">
                  <div>
                    <h4 className="text-lg font-bold text-white leading-none">{personalInfo.name}</h4>
                    <span className="text-[10px] text-blue-400 font-bold uppercase tracking-wider mt-1 block">
                      {personalInfo.title}
                    </span>
                  </div>
                  <div className="text-[9px] text-slate-500 text-right font-mono">
                    <div>{personalInfo.socials.location}</div>
                    <div>{personalInfo.socials.phone}</div>
                  </div>
                </div>

                {/* Simulated Content Body */}
                <div className="space-y-5 pt-4 text-xs">
                  
                  {/* Summary */}
                  <div className="space-y-1">
                    <h5 className="font-bold text-slate-300 uppercase tracking-wide text-[9px] text-purple-400">Profile</h5>
                    <p className="text-slate-400 leading-relaxed text-[11px]">
                      {personalInfo.summary}
                    </p>
                  </div>

                  {/* Education */}
                  <div className="space-y-2">
                    <h5 className="font-bold text-slate-300 uppercase tracking-wide text-[9px] text-purple-400">Education</h5>
                    {personalInfo.education.map((edu, idx) => (
                      <div key={idx} className="space-y-0.5">
                        <div className="flex justify-between font-semibold text-slate-200">
                          <span>{edu.degree}</span>
                          <span className="text-[10px] text-slate-500 font-mono">{edu.duration}</span>
                        </div>
                        <p className="text-slate-400 text-[11px]">{edu.institution}</p>
                      </div>
                    ))}
                  </div>

                  {/* Skills Mini Grid */}
                  <div className="space-y-2">
                    <h5 className="font-bold text-slate-300 uppercase tracking-wide text-[9px] text-purple-400">Core Expertise</h5>
                    <div className="flex flex-wrap gap-1">
                      {["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "JavaScript", "C++", "REST APIs", "OpenAI Integration"].map((skill) => (
                        <span key={skill} className="px-2 py-0.5 rounded bg-slate-900 border border-slate-850 text-[9px] text-slate-400">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Experience */}
                  <div className="space-y-3">
                    <h5 className="font-bold text-slate-300 uppercase tracking-wide text-[9px] text-purple-400">Recent Experiences</h5>
                    {personalInfo.experience.map((exp, idx) => (
                      <div key={idx} className="space-y-0.5">
                        <div className="flex justify-between font-semibold text-slate-200">
                          <span>{exp.role}</span>
                          <span className="text-[10px] text-slate-500 font-mono">{exp.duration}</span>
                        </div>
                        <p className="text-slate-400 text-[10px] font-medium">{exp.company}</p>
                        <p className="text-slate-500 text-[10px] leading-relaxed line-clamp-2">{exp.details}</p>
                      </div>
                    ))}
                  </div>

                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Resume;
