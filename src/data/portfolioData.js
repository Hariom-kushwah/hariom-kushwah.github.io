export const personalInfo = {
  name: "Hariom Kushwah",
  title: "Software Engineer | MERN Stack Developer",
  greeting: "Hello, I'm",
  summary: "Passionate full-stack developer skilled in React.js, Node.js, MongoDB, JavaScript, and AI-powered applications. Focused on building scalable, responsive, and modern web applications with user-centric interfaces.",
  socials: {
    github: "https://github.com/hariom-kushwah",
    linkedin: "https://linkedin.com/in/hariom-kushwah",
    email: "hariomkushwah973@gmail.com", // Professional placeholder email
    phone: "+91 9084078207", // Beautiful Indian number format placeholder
    location: "Sector-69 , Gurgaon, Haryana, India"
  },
  stats: [
    { label: "Years Experience", value: "0" },
    { label: "Projects Completed", value: "7-8" },
    { label: "Tech Stacks Mastered", value: "10+" },
    { label: "DSA Problems Solved", value: "400+" }
  ],
  education: [
    {
      degree: "Bachelor of Technology in Computer Science",
      institution: "Dronacharya Group of Institutions , Greater Noida",
      duration: "2021 - 2025",
      details: "Specializing in Software Engineering and Data Structures. CGPA: 8.5/10"
    }
  ],
  experience: [
    {
      role: "Full Stack Developer Intern",
      company: "InnovateTech Labs",
      duration: "June 2024 - Dec 2024",
      details: "Architected and delivered MERN stack features, optimized MongoDB queries reducing response times by 30%, and integrated OpenAI APIs for intelligent chat assistants."
    },
    {
      role: "Open Source Contributor",
      company: "Various Communities",
      duration: "2023 - Present",
      details: "Contributed to modern React component libraries, improved accessibility features, and maintained modular utility scripts."
    }
  ]
};

export const skillsData = [
  { name: "HTML5", percentage: 95, category: "Frontend", icon: "Html" },
  { name: "CSS3", percentage: 90, category: "Frontend", icon: "Css" },
  { name: "JavaScript", percentage: 92, category: "Frontend", icon: "Js" },
  { name: "React.js", percentage: 94, category: "Frontend", icon: "React" },
  { name: "Tailwind CSS", percentage: 95, category: "Frontend", icon: "Tailwind" },
  { name: "Node.js", percentage: 88, category: "Backend", icon: "Node" },
  { name: "Express.js", percentage: 85, category: "Backend", icon: "Express" },
  { name: "MongoDB", percentage: 86, category: "Database", icon: "Mongo" },
  { name: "Firebase", percentage: 82, category: "Database", icon: "Firebase" },
  { name: "Git & GitHub", percentage: 88, category: "Tools", icon: "Git" },
  { name: "REST API", percentage: 90, category: "Backend", icon: "Api" },
  { name: "OpenAI API", percentage: 80, category: "Tools", icon: "Brain" },
  { name: "C++", percentage: 85, category: "Languages", icon: "Cpp" },
  { name: "DSA", percentage: 90, category: "Languages", icon: "Dsa" }
];

export const projectsData = [
  {
    id: "edumatrix",
    title: "EduMatrix",
    subtitle: "NextGen Learning Platform",
    description: "A state-of-the-art educational portal facilitating seamless video courses, live progress trackers, quiz assessments, and rich discussion spaces. Features robust administrative dashboards for content creators.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    category: "Fullstack",
    image: "edumatrix", // custom CSS styled banner representation
    github: "https://github.com/hariom-kushwah/edumatrix",
    demo: "https://edumatrix-demo.vercel.app"
  },
  {
    id: "cartify",
    title: "Cartify E-Commerce",
    subtitle: "Feature-rich Online Shopping",
    description: "A premium electronic storefront utilizing real-time inventory management, advanced filters, instant search, Firebase secure authentication, and interactive shopping cart checkout simulation.",
    tech: ["React.js", "Tailwind CSS", "Firebase", "Express.js", "Node.js"],
    category: "Fullstack",
    image: "cartify",
    github: "https://github.com/hariom-kushwah/cartify",
    demo: "https://cartify-shop.vercel.app"
  },
  {
    id: "devdetection",
    title: "Dev Detection",
    subtitle: "AI Tech Scanner Portal",
    description: "An innovative utility utilizing advanced artificial intelligence (OpenAI API integration) to analyze repositories and environment files to automatically scan and identify tech-stacks, suggesting clean code optimizations.",
    tech: ["React.js", "Node.js", "OpenAI API", "Tailwind CSS", "REST API"],
    category: "AI & Tools",
    image: "devdetection",
    github: "https://github.com/hariom-kushwah/dev-detection",
    demo: "https://dev-detection.vercel.app"
  },
  {
    id: "antigravity",
    title: "AntiGravity Portfolio",
    subtitle: "Modern Developer Showroom",
    description: "The ultra-sleek, high-performance portfolio website you are experiencing now. Clean visual hierarchy, responsive layout filters, modern glassmorphic theme accents, and super-fast load speeds.",
    tech: ["React.js", "Tailwind CSS", "Vite", "Lucide Icons"],
    category: "Frontend",
    image: "antigravity",
    github: "https://github.com/hariom-kushwah/antigravity-portfolio",
    demo: "https://hariom-kushwah.vercel.app"
  },
  {
    id: "weatherapp",
    title: "Weather Application",
    subtitle: "Real-time Climate Dashboard",
    description: "A beautiful weather forecast platform providing precise atmospheric conditions, geolocation detection, smart activity recommendations, and elegant visual graphics corresponding to actual weather.",
    tech: ["React.js", "Tailwind CSS", "REST API", "Geolocation"],
    category: "Frontend",
    image: "weatherapp",
    github: "https://github.com/hariom-kushwah/weather-dashboard",
    demo: "https://weather-sky.vercel.app"
  },
  {
    id: "passwordgen",
    title: "Password Generator",
    subtitle: "Secure Key Utility",
    description: "A robust cryptographic key builder that generates reliable, high-entropy password strings based on customizable configurations (length, character mixes) with quick clipboard integration.",
    tech: ["React.js", "Tailwind CSS", "JavaScript", "LocalStorage"],
    category: "Frontend",
    image: "passwordgen",
    github: "https://github.com/hariom-kushwah/secure-password-generator",
    demo: "https://secure-pass-gen.vercel.app"
  },
  {
  id: "realtimechat",
  title: "Real-Time Chat Application",
  subtitle: "Instant Messaging MERN Platform",
  description: "A full-stack real-time chat application enabling instant messaging, secure JWT authentication, online user tracking, responsive modern UI, and seamless communication using Socket.io technology.",
  tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Socket.io", "Tailwind CSS", "JWT"],
  category: "Full Stack",
  image: "realtimechat",
  github: "https://github.com/hariom-kushwah/realtime-chat-app",
  demo: "https://realtime-chat-app.vercel.app"
},
];
