import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle } from 'lucide-react';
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


const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitStatus, setSubmitStatus] = useState(null); // null, 'submitting', 'success'

  const validateForm = () => {
    let tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = 'Full Name is required.';
    
    if (!formData.email.trim()) {
      tempErrors.email = 'Email address is required.';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Please provide a valid email address.';
    }

    if (!formData.message.trim()) {
      tempErrors.message = 'Please write a message before sending.';
    } else if (formData.message.trim().length < 10) {
      tempErrors.message = 'Message must be at least 10 characters long.';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear errors as user types
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setSubmitStatus('submitting');
    
    // Simulate successful form delivery API call
    setTimeout(() => {
      setSubmitStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setSubmitStatus(null), 5000); // Clear message after 5s
    }, 1500);
  };

  return (
    <section id="contact" className="py-20 bg-slate-950/20 relative overflow-hidden">
      {/* Visual floating accent */}
      <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-purple-600/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Get In <span className="text-gradient">Touch</span>
          </h2>
          <div className="h-1 w-12 bg-gradient-primary rounded-full mx-auto mt-4" />
          <p className="text-slate-400 mt-4 text-base sm:text-lg">
            Have a project in mind, want to discuss software development opportunities, or just say hello? Drop a line!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left Column: Coordinates details */}
          <div className="lg:col-span-5 space-y-6">
            
            <h3 className="text-xl font-bold text-white text-left">
              Contact Information
            </h3>
            
            <div className="grid grid-cols-1 gap-4">
              
              {/* Email Card */}
              <a 
                href={`mailto:${personalInfo.socials.email}`}
                className="glass p-5 rounded-2xl flex items-center gap-4 hover:-translate-y-1 hover:border-slate-700/60 hover:shadow-lg hover:shadow-blue-500/5 transition-all duration-300 text-left group"
              >
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-900 text-blue-400 group-hover:bg-gradient-primary group-hover:text-white transition-all duration-300 flex-shrink-0">
                  <Mail size={20} />
                </div>
                <div>
                  <span className="block text-xs font-semibold text-slate-400 uppercase tracking-wide">Email Me</span>
                  <span className="block font-bold text-slate-200 text-sm sm:text-base break-all">{personalInfo.socials.email}</span>
                </div>
              </a>

              {/* Phone Card */}
              <a 
                href={`tel:${personalInfo.socials.phone.replace(/\s+/g, '')}`}
                className="glass p-5 rounded-2xl flex items-center gap-4 hover:-translate-y-1 hover:border-slate-700/60 hover:shadow-lg hover:shadow-blue-500/5 transition-all duration-300 text-left group"
              >
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-900 text-purple-400 group-hover:bg-gradient-primary group-hover:text-white transition-all duration-300 flex-shrink-0">
                  <Phone size={20} />
                </div>
                <div>
                  <span className="block text-xs font-semibold text-slate-400 uppercase tracking-wide">Call Me</span>
                  <span className="block font-bold text-slate-200 text-sm sm:text-base">{personalInfo.socials.phone}</span>
                </div>
              </a>

              {/* Location Card */}
              <div 
                className="glass p-5 rounded-2xl flex items-center gap-4 hover:-translate-y-1 transition-all duration-300 text-left group"
              >
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-900 text-emerald-400 flex-shrink-0">
                  <MapPin size={20} />
                </div>
                <div>
                  <span className="block text-xs font-semibold text-slate-400 uppercase tracking-wide">Location</span>
                  <span className="block font-bold text-slate-200 text-sm sm:text-base">{personalInfo.socials.location}</span>
                </div>
              </div>

            </div>

            {/* Quick social follow links */}
            <div className="pt-2 text-left space-y-4">
              <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400">Social Connections</h4>
              <div className="flex items-center gap-3">
                <a 
                  href={personalInfo.socials.github} 
                  target="_blank" 
                  rel="noreferrer"
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-900 text-slate-300 hover:text-white hover:border-slate-800 transition-all font-semibold text-xs"
                >
                  <Github size={16} className="text-slate-400" />
                  <span>GitHub</span>
                </a>
                <a 
                  href={personalInfo.socials.linkedin} 
                  target="_blank" 
                  rel="noreferrer"
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-900 text-slate-300 hover:text-white hover:border-slate-800 transition-all font-semibold text-xs"
                >
                  <Linkedin size={16} className="text-blue-500" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Validation Contact Form */}
          <div className="lg:col-span-7">
            <div className="glass p-6 sm:p-8 rounded-2xl border border-slate-800 relative bg-slate-950/40">
              
              <h3 className="text-xl font-bold text-white mb-6 text-left">
                Send a Message
              </h3>

              <form onSubmit={handleSubmit} className="space-y-5 text-left" noValidate>
                
                {/* Name field */}
                <div className="space-y-1.5">
                  <label htmlFor="name" className="block text-xs font-semibold text-slate-300 tracking-wide uppercase">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className={`w-full bg-slate-950/80 border rounded-xl px-4 py-3 text-sm text-slate-200 focus:outline-none focus:ring-1 focus:ring-purple-500 transition-all duration-300 ${
                      errors.name ? 'border-red-500/50 bg-red-950/5' : 'border-slate-800 focus:border-purple-500/80'
                    }`}
                    placeholder="Enter your name"
                  />
                  {errors.name && (
                    <div className="flex items-center gap-1 text-[11px] text-red-400 font-medium">
                      <AlertCircle size={12} />
                      <span>{errors.name}</span>
                    </div>
                  )}
                </div>

                {/* Email field */}
                <div className="space-y-1.5">
                  <label htmlFor="email" className="block text-xs font-semibold text-slate-300 tracking-wide uppercase">
                    Your Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`w-full bg-slate-950/80 border rounded-xl px-4 py-3 text-sm text-slate-200 focus:outline-none focus:ring-1 focus:ring-purple-500 transition-all duration-300 ${
                      errors.email ? 'border-red-500/50 bg-red-950/5' : 'border-slate-800 focus:border-purple-500/80'
                    }`}
                    placeholder="name@example.com"
                  />
                  {errors.email && (
                    <div className="flex items-center gap-1 text-[11px] text-red-400 font-medium">
                      <AlertCircle size={12} />
                      <span>{errors.email}</span>
                    </div>
                  )}
                </div>

                {/* Message field */}
                <div className="space-y-1.5">
                  <label htmlFor="message" className="block text-xs font-semibold text-slate-300 tracking-wide uppercase">
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleInputChange}
                    className={`w-full bg-slate-950/80 border rounded-xl px-4 py-3 text-sm text-slate-200 focus:outline-none focus:ring-1 focus:ring-purple-500 transition-all duration-300 ${
                      errors.message ? 'border-red-500/50 bg-red-950/5' : 'border-slate-800 focus:border-purple-500/80'
                    }`}
                    placeholder="Describe your project, coordinates or comments..."
                  />
                  {errors.message && (
                    <div className="flex items-center gap-1 text-[11px] text-red-400 font-medium">
                      <AlertCircle size={12} />
                      <span>{errors.message}</span>
                    </div>
                  )}
                </div>

                {/* Submit Feedback Notifications */}
                {submitStatus === 'success' && (
                  <div className="flex items-center gap-2 p-4 rounded-xl bg-emerald-950/40 border border-emerald-900/60 text-emerald-400 text-xs sm:text-sm font-semibold">
                    <CheckCircle2 size={18} className="flex-shrink-0" />
                    <span>Your message has been delivered successfully! Hariom will get back to you shortly.</span>
                  </div>
                )}

                {/* Send Button */}
                <button
                  type="submit"
                  disabled={submitStatus === 'submitting'}
                  className="flex items-center justify-center gap-2 px-6 py-3.5 w-full rounded-xl font-semibold text-white bg-gradient-primary hover:opacity-95 hover:shadow-lg hover:shadow-purple-500/20 active:scale-[0.98] transition-all disabled:opacity-75 disabled:pointer-events-none text-sm uppercase tracking-wider"
                >
                  <Send size={16} className={submitStatus === 'submitting' ? 'animate-bounce' : ''} />
                  <span>{submitStatus === 'submitting' ? 'Sending Message...' : 'Send Message'}</span>
                </button>

              </form>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
