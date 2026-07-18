// ============================================================
// ALL PORTFOLIO CONTENT — edit this file to update your site
// ============================================================

export const personalInfo = {
  name: "M Pranesh",
  firstName: "Pranesh",
  role: "Full-Stack Developer",
  email: "praneshcollege1904@gmail.com",
  location: "Vellore, Tamil Nadu",
  phone: "+91 XXXXXXXXXX",
  github: "https://github.com/pranesh190405",
  linkedin: "https://www.linkedin.com/in/m-pranesh-19apr0405",
  leetcode: "https://leetcode.com/u/PRANESH_1904/",
  resume: "/Pranesh_Resume.pdf",
  bio: `Motivated Computer Science undergraduate specializing in full-stack development and problem solving. I love building products that combine elegant engineering with real-world impact — whether it's a mental health platform, a food delivery ecosystem, or a marketplace for farmers.`,
  bioExtended: `Beyond the keyboard, I'm a bike enthusiast who finds clarity on long rides, an avid swimmer with 3 bronze medals to show for it, and someone who's always chasing a new city or trail to explore. I believe the best engineers are those who are as curious about the world as they are about code.`,
  funFacts: [
    { icon: "🏊", label: "3 Bronze Medals in swimming" },
    { icon: "🏍️", label: "Long-ride enthusiast" },
    { icon: "✈️", label: "Travel & culture explorer" },
    { icon: "🏋️", label: "Fitness freak" },
  ],
  stats: [
    { value: "3+", label: "Major Projects" },
    { value: "25+", label: "Technologies" },
    { value: "8.47", label: "CGPA" },
    { value: "2", label: "Hackathon Awards" },
  ],
};

export const education = [
  {
    degree: "B.Tech — Computer Science & Engineering",
    institution: "Amrita Vishwa Vidyapeetham",
    location: "Amritapuri, Kerala",
    duration: "2023 – 2027",
    cgpa: "8.47 / 10.0",
    highlights: ["Dean's List Nominee", "Active in Hackathons"],
  },
];

export const experiences = [
  {
    title: "Software Development Intern",
    company: "Vattara Solutions",
    location: "Vellore, Tamil Nadu",
    duration: "April 2026 – May 2026",
    type: "Internship",
    logo: "🏢",
    color: "#7c3aed",
    bullets: [
      "Built a WhatsApp-based automation platform for warranty verification, service booking, and customer-to-agent routing.",
      "Integrated Twilio APIs with a Django backend and PostgreSQL database to develop scalable real-time communication workflows.",
      "Developed a React-based CRM portal, streamlining customer request management and support operations.",
      "Optimized backend automation and implemented webhook testing workflows using ngrok.",
    ],
    techUsed: ["React", "Django", "PostgreSQL", "Twilio API", "ngrok"],
  },
];

export const skills = {
  languages: [
    { name: "Python", level: 90, icon: "SiPython", color: "#3776ab" },
    { name: "Java", level: 80, icon: "SiJava", color: "#ed8b00" },
    { name: "C", level: 75, icon: "SiC", color: "#a8b9cc" },
    { name: "SQL", level: 85, icon: "SiMysql", color: "#4479a1" },
    { name: "Haskell", level: 60, icon: "SiHaskell", color: "#5d4f85" },
  ],
  frontend: [
    { name: "React.js", level: 88, icon: "SiReact", color: "#61dafb" },
    { name: "Next.js", level: 82, icon: "SiNextdotjs", color: "#ffffff" },
    { name: "React Native", level: 75, icon: "SiReact", color: "#61dafb" },
    { name: "Tailwind CSS", level: 85, icon: "SiTailwindcss", color: "#06b6d4" },
    { name: "HTML/CSS", level: 90, icon: "SiHtml5", color: "#e34f26" },
  ],
  backend: [
    { name: "Node.js", level: 85, icon: "SiNodedotjs", color: "#339933" },
    { name: "Express.js", level: 82, icon: "SiExpress", color: "#ffffff" },
    { name: "Django", level: 70, icon: "SiDjango", color: "#092e20" },
    { name: "REST APIs", level: 88, icon: "SiPostman", color: "#ff6c37" },
    { name: "WebSockets", level: 75, icon: "SiSocketdotio", color: "#010101" },
  ],
  databases: [
    { name: "MongoDB", level: 85, icon: "SiMongodb", color: "#47a248" },
    { name: "PostgreSQL", level: 78, icon: "SiPostgresql", color: "#336791" },
    { name: "MySQL", level: 80, icon: "SiMysql", color: "#4479a1" },
  ],
  dataScience: [
    { name: "NumPy", level: 80, icon: "SiNumpy", color: "#013243" },
    { name: "Pandas", level: 82, icon: "SiPandas", color: "#150458" },
    { name: "Matplotlib", level: 75, icon: "SiPlotly", color: "#3f4f75" },
    { name: "Tableau", level: 70, icon: "SiTableau", color: "#e97627" },
    { name: "Power BI", level: 68, icon: "SiPowerbi", color: "#f2c811" },
    { name: "scikit-learn", level: 72, icon: "SiScikitlearn", color: "#f7931e" },
  ],
  tools: [
    { name: "Git", level: 88, icon: "SiGit", color: "#f05032" },
    { name: "GitHub", level: 90, icon: "SiGithub", color: "#ffffff" },
    { name: "Vercel", level: 80, icon: "SiVercel", color: "#ffffff" },
    { name: "Postman", level: 85, icon: "SiPostman", color: "#ff6c37" },
    { name: "VS Code", level: 95, icon: "SiVisualstudiocode", color: "#007acc" },
  ],
};

export const projects = [
  {
    id: 1,
    title: "MentiSpace",
    subtitle: "Digital Mental Health Platform",
    description:
      "A full-stack web platform combining AI-assisted companionship, peer support, and virtual counseling. Features real-time video/chat powered by WebRTC & Socket.io, and an AI companion powered by Google Gemini API.",
    longDesc:
      "Engineered with a MERN stack backend and a feature-rich React frontend. MentiSpace addresses campus mental health by providing a safe, accessible, and intelligent space for students.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=700&h=450&fit=crop&q=80",
    tech: ["MongoDB", "Express", "React", "Node.js", "WebRTC", "Socket.io", "Gemini API", "JWT"],
    github: "#",
    live: "#",
    featured: true,
    color: "#7c3aed",
    badge: "MERN Stack",
  },
  {
    id: 2,
    title: "Mealy",
    subtitle: "Smart Campus Food Delivery App",
    description:
      "A mobile-first ecosystem with a dynamic surplus-pricing engine. Architected a peer-to-peer delivery marketplace with batch matching logic and JWT/RBAC secure access for students and vendors.",
    longDesc:
      "Built with React Native for cross-platform mobile, Node.js microservice-style backend, and MongoDB for fast document storage. Socket.io handles real-time order tracking.",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=700&h=450&fit=crop&q=80",
    tech: ["React Native", "Node.js", "MongoDB", "Socket.io", "JWT", "Redux"],
    github: "#",
    live: "#",
    featured: true,
    color: "#06b6d4",
    badge: "React Native",
  },
  {
    id: 3,
    title: "Farmer Connect",
    subtitle: "Digital Agricultural Marketplace PWA",
    description:
      "A mobile-first Progressive Web App connecting farmers directly with buyers. Implemented 8-language multilingual support via Google Translation API and hands-free voice search using the Web Speech API.",
    longDesc:
      "Built with Next.js for SSR, Redux Toolkit for state, and designed with Tailwind CSS. Achieved a Lighthouse PWA score of 95+ with offline-first capabilities.",
    image: "https://images.unsplash.com/photo-1605000797499-95a51c5269ae?w=700&h=450&fit=crop&q=80",
    tech: ["Next.js", "Redux Toolkit", "Tailwind CSS", "PWA", "Google Translation API", "Web Speech API"],
    github: "#",
    live: "#",
    featured: true,
    color: "#10b981",
    badge: "Next.js PWA",
  },
  {
    id: 4,
    title: "PatternX",
    subtitle: "String Matching Algorithm Suite",
    description:
      "Three applications showcasing classical algorithms: Earthquake Detection (KMP), Stock Prediction (Rabin–Karp), and Plagiarism Detection (Boyer–Moore).",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=700&h=450&fit=crop&q=80",
    tech: ["Python", "KMP", "Rabin-Karp", "Boyer-Moore", "DSA"],
    github: "#",
    live: "#",
    featured: false,
    color: "#f59e0b",
    badge: "Python",
  },
  {
    id: 5,
    title: "PathPilot",
    subtitle: "DSA-Based Ride Handling System",
    description:
      "A ride-handling simulation in Python covering ride requests, driver matching, route optimization with A*, and payment logic using graphs, heaps, and hash maps.",
    image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=700&h=450&fit=crop&q=80",
    tech: ["Python", "A* Algorithm", "Graphs", "Heaps", "Hash Maps", "DSA"],
    github: "#",
    live: "#",
    featured: false,
    color: "#ef4444",
    badge: "Python + DSA",
  },
];

export const achievements = [
  {
    title: "Smart India Hackathon (SIH) 2025",
    description: "Selected in the Top 45 teams out of 110 in the internal hackathon round. Built a government-problem solution under 24 hours.",
    icon: "🏆",
    color: "#f59e0b",
    category: "Hackathon",
  },
  {
    title: "Build2Break — Anokha 2026",
    description: "Secured 4th place with an Honourable Mention in the 24-hour inter-college hackathon. Built MentiSpace during the event.",
    icon: "🥉",
    color: "#7c3aed",
    category: "Hackathon",
  },
  {
    title: "3× Bronze Medals — Swimming",
    description: "Won 3 Bronze Medals at the Inter-Amrita Sports Meet. Regular competitive swimmer.",
    icon: "🏊",
    color: "#06b6d4",
    category: "Sports",
  },
  {
    title: "Full Stack Web Dev — Apna College",
    description: "Completed comprehensive MERN stack course covering React, Node.js, MongoDB, DSA, and system design patterns.",
    icon: "📜",
    color: "#10b981",
    category: "Certification",
  },
  {
    title: "DSA Mastery — Apna College",
    description: "Completed advanced DSA course with 200+ problems solved covering Trees, Graphs, DP, and Greedy algorithms.",
    icon: "⚡",
    color: "#6366f1",
    category: "Certification",
  },
  {
    title: "Data Science Foundations",
    description: "Completed Data Science course covering NumPy, Pandas, Matplotlib, Seaborn, and Machine Learning fundamentals.",
    icon: "🔬",
    color: "#ec4899",
    category: "Certification",
  },
];

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];

export const typingRoles = [
  "Full-Stack Developer",
  "MERN Stack Engineer",
  "Next.js Enthusiast",
  "Problem Solver",
  "AI-Integrations Explorer",
  "Open Source Contributor",
];
