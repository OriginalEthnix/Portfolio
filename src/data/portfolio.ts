// ─────────────────────────────────────────────────────────────────────────────
// VIBE STUDIO v2.0.0  —  Dhruv Wadhwa Portfolio Data (Single Source of Truth)
// ─────────────────────────────────────────────────────────────────────────────

export const socialLinks = {
  gmail: "mailto:dhruv.b.wadhwa@gmail.com",
  github: "https://github.com/OriginalEthnix",
  linkedin: "https://linkedin.com/in/dhruv-wadhwa-2b8b97264",
  instagram: "https://www.instagram.com/dhruv.stfu/",
  twitter: "https://twitter.com/dhruvwadhwa",
  discord: "https://discord.com/users/dhruvwadhwa",
  spotify: "https://open.spotify.com/artist/284fVZiigW9PYX9aw9Xc6D?si=j6KV637WQ5u2dPUY6-DEEw",
  spotifyArtistId: "284fVZiigW9PYX9aw9Xc6D",
  youtube: "https://youtube.com/@wadhwave",
  wadhwave: "https://www.instagram.com/wadhwave/",
};

export const contactInfo = {
  email: "dhruv.b.wadhwa@gmail.com",
  phone: "+91-72060-11395",
  location: "VIT Chennai, Tamil Nadu, India",
  resume: "/resume.pdf",
  portfolio: "",
};

export const profile = {
  name: "Dhruv Wadhwa",
  title: "DHRUV WADHWA",
  education: "B.Tech CSE (AI & Robotics)",
  university: "VIT Chennai",
  roles: ["Developer", "AI & Robotics Student", "Rapper", "Performer"],
  bio: "Building at the intersection of code, creativity, and chaos. CS undergrad by day, rapper and performer by night. I turn ideas into impact — whether it's a full-stack app or a stage performance.",
  tempo: "140",
  genre: "Developer / Creator",
  status: "Currently Building Cool Stuff",
  version: "2.0.0",
};

export type ProjectStatus = "ACTIVE" | "COMPLETED" | "PROTOTYPE" | "SIMULATION" | "DEV";

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  gear: string;
  stack: string[];
  desc: string;
  features: string[];
  challenges?: string;
  outcome?: string;
  color: string;
  glow: string;
  icon: string;
  voiceText: string;
  status: ProjectStatus;
  image?: string;
  githubLink?: string;
  demoLink?: string;
  link?: string;
  role?: string;
  users?: string;
  performanceMetric?: string;
  featured?: boolean;
  note?: string;
}

export interface Certificate {
  id: string;
  name: string;
  issuer: string;
  date: string;
  category: string;
  credentialId?: string;
  color: string;
  glow: string;
  skills: string[];
  summary: string;
  voiceText: string;
  image?: string;
  verifyUrl?: string;
}

export interface Experience {
  id: string;
  role: string;
  org: string;
  duration: string;
  type: string;
  color: string;
  glow: string;
  icon: string;
  description?: string;
  responsibilities: string[];
  achievements: string[];
  impact?: string;
  skills?: string[];
  voiceText: string;
  note?: string;
}

export interface LeadershipRole {
  id: string;
  role: string;
  org: string;
  color: string;
  duration: string;
  desc: string;
}

export type ExperienceLevel = "BEGINNER" | "INTERMEDIATE" | "ADVANCED" | "PRODUCTION READY";

export interface Skill {
  name: string;
  experienceLevel: ExperienceLevel;
  projectsUsed?: number;
  yearsUsed?: string;
  color: string;
  type?: string;
}

export interface Hobby {
  id: string;
  name: string;
  icon: string;
  color: string;
  glow: string;
  description: string;
  achievements: string[];
  vibe: string;
}

export type PatentStatus = "PUBLISHED" | "FILED" | "GRANTED";

export interface Patent {
  id: string;
  title: string;
  applicationNumber: string;
  status: PatentStatus;
  statusNote: string;
  patentOffice: string;
  fieldOfInvention: string;
  applicationType: string;
  filingDate: string;
  publicationDate: string;
  publicationBasis?: string;
  requestForExaminationDate?: string;
  applicant: string;
  inventors: string[];
  researchDomain: string[];
  role: string;
  voiceText: string;
  color: string;
  glow: string;
  abstract?: string;
  publicationNumber?: string;
  documentUrl?: string;
  verifyUrl?: string;
}

export interface Achievement {
  id: string;
  title: string;
  subtitle: string;
  description?: string;
  category: "Tech" | "Leadership" | "Music" | "Business" | "Certification" | "Research & Intellectual Property";
  iconName:
    | "Award"
    | "Star"
    | "Mic2"
    | "Users"
    | "Code"
    | "Trophy"
    | "Cpu"
    | "TrendingUp"
    | "Briefcase"
    | "Globe"
    | "GraduationCap"
    | "FileText";
  color: string;
}

export const projects: Project[] = [
  {
    id: "docuforge-ai",
    title: "DocuForge AI",
    subtitle: "AI-Powered Software Engineering Documentation",
    category: "AI / Full Stack / SaaS",
    gear: "AI Documentation Synth",
    stack: [
      "React 19",
      "TypeScript",
      "Vite",
      "Tailwind CSS v4",
      "FastAPI",
      "Python",
      "SQLAlchemy",
      "SQLite",
      "Amazon S3",
      "AWS",
    ],
    desc: "An AI-powered platform designed to automate software engineering documentation, helping developers generate structured technical documents through an intuitive web interface.",
    features: [
      "AI-powered documentation generation",
      "Structured software engineering documents",
      "Modern dashboard interface",
      "Cloud-based document storage",
      "Secure, time-limited document access using S3 presigned URLs",
      "REST API architecture",
      "Authentication and document management",
    ],
    color: "#f59e0b",
    glow: "rgba(245, 158, 11, 0.25)",
    icon: "📄",
    voiceText:
      "DocuForge AI is an AI-powered platform that automates software engineering documentation using React 19, FastAPI, SQLAlchemy, and secure Amazon S3 storage with presigned URLs.",
    githubLink: "https://github.com/OriginalEthnix/DocuForge",
    status: "COMPLETED",
    featured: true,
    role: "Full Stack Developer",
  },
  {
    id: "sticky-wall",
    title: "Sticky Wall",
    subtitle: "Interactive Digital Workspace",
    category: "Productivity / Full Stack / Web Application",
    gear: "Canvas Patch Matrix",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase", "Clerk", "Vercel"],
    desc: "A digital sticky-note workspace that allows users to organize ideas, tasks and notes through an interactive, customizable canvas.",
    features: [
      "Interactive sticky notes",
      "Customizable digital workspace",
      "User authentication",
      "Cloud database integration",
      "Visual organization of notes",
      "Drawing and stylus-oriented workspace",
    ],
    color: "#06b6d4",
    glow: "rgba(6, 182, 212, 0.25)",
    icon: "🗒️",
    voiceText:
      "Sticky Wall is an interactive digital sticky-note workspace built with Next.js, TypeScript, Supabase, and Clerk, featuring visual organization and a drawing- and stylus-oriented canvas.",
    githubLink: "https://github.com/OriginalEthnix/StickyWall",
    status: "COMPLETED",
    role: "Full Stack Developer",
  },
  {
    id: "flowshield",
    title: "FlowShield",
    subtitle: "Intelligent Evacuation Route Planner",
    category: "Algorithms / Simulation / DAA",
    gear: "Pathfinding Signal Router",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "A* Search Algorithm", "Priority Queue / Min Heap"],
    desc: "An interactive evacuation planning simulator that uses pathfinding algorithms to dynamically recalculate evacuation routes when corridors become blocked.",
    features: [
      "Dynamic evacuation route planning",
      "Real-time route recalculation",
      "Blocked corridor simulation",
      "Five interactive simulation scenarios",
      "Algorithm visualization",
      "A* pathfinding implementation",
    ],
    color: "#ef4444",
    glow: "rgba(239, 68, 68, 0.25)",
    icon: "🛡️",
    voiceText:
      "FlowShield is an individually developed evacuation planning simulator powered by A-star search and a min-heap priority queue, dynamically recalculating routes across five interactive scenarios.",
    status: "COMPLETED",
    role: "Solo Developer",
    performanceMetric: "5 scenarios",
  },
  {
    id: "focusforge",
    title: "FocusForge",
    subtitle: "AI-Powered Productivity Platform",
    category: "AI / Productivity / Web Application",
    gear: "BPM Focus Engine",
    stack: ["Gemini API"],
    desc: "A productivity platform combining task management, Pomodoro focus sessions, AI-powered productivity analysis and an interactive AI assistant.",
    features: [
      "To-do and task management",
      "Pomodoro focus timer",
      "Detailed work summaries",
      "Work frequency tracking",
      "AI-powered productivity analysis using the Gemini API",
      "Interactive AI chatbot",
      "Productivity insights",
    ],
    color: "#a78bfa",
    glow: "rgba(167, 139, 250, 0.25)",
    icon: "🔥",
    voiceText:
      "FocusForge is an AI-powered productivity platform combining task management, Pomodoro focus sessions, work summaries, and Gemini API-powered insights with an interactive chatbot.",
    status: "COMPLETED",
  },
  {
    id: "drone-rescue-system",
    title: "Drone Rescue System",
    subtitle: "Drone Rescue Project",
    category: "Robotics / Systems",
    gear: "Telemetry Dispatch Unit",
    stack: [],
    desc: "Drone Rescue System project hosted on GitHub. Detailed overview, tech stack, and key features will be added shortly.",
    features: [
      "Source repository available on GitHub",
    ],
    color: "#38bdf8",
    glow: "rgba(56, 189, 248, 0.22)",
    icon: "🚁",
    voiceText:
      "Drone Rescue System is available on GitHub. Detailed description and technical specifications will be updated soon.",
    githubLink: "https://github.com/OriginalEthnix/DroneRescueSystem",
    status: "COMPLETED",
  },
  {
    id: "unifixed",
    title: "UniFixed",
    subtitle: "AI Powered College Predictor",
    category: "AI / Full Stack / EdTech",
    gear: "AI Mastering EQ Plugin",
    stack: ["React", "Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL"],
    desc: "Full-stack decision platform utilizing admission datasets with dynamic rank-based filtering and optimized search arrays. Helps students discover admission opportunities through intelligent ranking analysis.",
    features: [
      "AI-powered rank-based college matching",
      "Dynamic filtering across 1000+ colleges",
      "Real-time admission probability calculator",
      "Personalized recommendation engine",
    ],
    challenges: "Processing massive admission datasets efficiently while maintaining sub-100ms search response times.",
    outcome: "Helped 200+ students make informed college choices during admission season.",
    color: "#f97316",
    glow: "rgba(249, 115, 22, 0.2)",
    icon: "🎛️",
    voiceText:
      "UniFixed is an AI-powered college predictor helping students discover admission opportunities through intelligent rank-based analysis across thousands of institutions.",
    githubLink: "https://github.com/OriginalEthnix/UniFixed",
    status: "ACTIVE",
    role: "Full Stack Developer",
    users: "200+",
    performanceMetric: "<100ms",
  },
  {
    id: "smartcity",
    title: "Smart City Infrastructure",
    subtitle: "Monitoring System",
    category: "IoT / Machine Learning / Hardware",
    gear: "Analog Patchbay Synth",
    stack: ["ESP32", "Arduino", "Python", "ML", "IoT", "Sensor Arrays"],
    desc: "IoT platform tracking live drainage, garbage, and mosquito hazards using an array of physical hardware sensors and ML automated image analysis.",
    features: [
      "Real-time IoT sensor data streaming",
      "ML-based image analysis for hazard detection",
      "Multi-node ESP32 mesh network",
      "Automated alert and reporting system",
    ],
    challenges: "Building reliable real-time communication between distributed sensor nodes in low-connectivity environments.",
    outcome: "Demonstrated 94% hazard detection accuracy in prototype testing.",
    color: "#8b5cf6",
    glow: "rgba(139, 92, 246, 0.2)",
    icon: "🔌",
    voiceText:
      "Smart City Infrastructure Monitoring System uses IoT sensor arrays and ML image analysis to track drainage, waste, and hazards in real time across urban areas.",
    status: "PROTOTYPE",
    role: "IoT Developer",
    users: "Prototype",
    performanceMetric: "94% accuracy",
  },
  {
    id: "midas",
    title: "Midas Core Banking",
    subtitle: "Backend Simulation",
    category: "Backend / Distributed Systems",
    gear: "Event-Driven Compressor",
    stack: ["Java", "Spring Boot", "Apache Kafka", "H2", "JPA", "Hibernate"],
    desc: "Financial processing framework leveraging Apache Kafka for real-time event-driven transaction handling and secure REST API balance routing.",
    features: [
      "Event-driven architecture with Apache Kafka",
      "Real-time transaction processing pipeline",
      "Secure REST API with JWT authentication",
      "Multi-account balance management system",
    ],
    challenges: "Ensuring ACID compliance while maintaining high throughput with Kafka event streams.",
    outcome: "Processed 10,000+ simulated transactions with zero data inconsistency.",
    color: "#34d399",
    glow: "rgba(52, 211, 153, 0.2)",
    icon: "⚡",
    voiceText:
      "Midas is a core banking backend simulation built with Java Spring Boot and Apache Kafka, featuring real-time event-driven transaction processing and secure financial operations.",
    status: "SIMULATION",
    role: "Backend Developer",
    users: "Simulation",
    performanceMetric: "10K+ transactions",
  },
  {
    id: "goaltracker",
    title: "Goal Tracker",
    subtitle: "Habit Management System",
    category: "Productivity / Frontend",
    gear: "BPM Master Sequencer",
    stack: ["JavaScript", "CSS3", "Chart.js", "LocalStorage API"],
    desc: "Analytics suite featuring weekly habit frequency trackers, priority-effort metrics charts, and an integrated Pomodoro timer with streak tracking.",
    features: [
      "Weekly habit frequency visualization",
      "Priority-effort matrix charts",
      "Integrated Pomodoro timer",
      "Streak tracking and achievements",
    ],
    challenges: "Designing an intuitive UX that motivates consistent habit building without overwhelming users.",
    outcome: "Personal productivity increased 40% during 3-month self-usage test.",
    color: "#fb923c",
    glow: "rgba(251, 146, 60, 0.2)",
    icon: "🎹",
    voiceText:
      "Goal Tracker is a habit management analytics suite with weekly trackers, priority-effort matrices, and a built-in Pomodoro timer for maximum productivity.",
    status: "COMPLETED",
    role: "Frontend Developer",
    users: "Personal",
    performanceMetric: "40% productivity boost",
  },
  {
    id: "libms",
    title: "Library Management System",
    subtitle: "PL/SQL Database Engine",
    category: "Databases / Oracle PL/SQL",
    gear: "Core Preset Database",
    stack: ["Oracle SQL", "PL/SQL", "APEX", "Triggers", "Procedures"],
    desc: "Database automation engine housing procedures, multi-table structural relational constraints, triggers, and comprehensive fine metrics using Oracle PL/SQL.",
    features: [
      "Complex PL/SQL stored procedures",
      "Automated fine calculation triggers",
      "Multi-table relational schema design",
      "Oracle APEX administrative interface",
    ],
    challenges: "Designing efficient queries for complex multi-join operations across large book inventory datasets.",
    outcome: "Reduced library admin overhead by 60% through automation.",
    color: "#60a5fa",
    glow: "rgba(96, 165, 250, 0.2)",
    icon: "💾",
    voiceText:
      "Library Management System is an Oracle PL/SQL database engine with automated triggers, stored procedures, and fine management for complete library operations.",
    status: "COMPLETED",
    role: "Database Developer",
    users: "Academic",
    performanceMetric: "60% overhead reduction",
  },
];

export const certificates: Certificate[] = [
  {
    id: "mckinsey-forward",
    name: "McKinsey Forward Program",
    issuer: "McKinsey.org (McKinsey & Company)",
    date: "December 15, 2026",
    category: "Business / Professional Development",
    color: "#fbbf24",
    glow: "rgba(251, 191, 36, 0.22)",
    skills: [
      "Problem Solving",
      "Critical Thinking",
      "Communication",
      "Collaboration",
      "Adaptability",
      "Digital Literacy",
    ],
    summary:
      "Completed the McKinsey.org Forward online learning program, developing practical skills in problem-solving, communication, adaptability, resilience, and digital capabilities.",
    voiceText:
      "Completed the McKinsey Forward Program on December 15, 2026, developing foundational professional skills in problem-solving, critical thinking, communication, collaboration, adaptability, and digital literacy.",
    image: "/images/certs/mckinsey-forward.jpg",
  },
  {
    id: "scaler-js",
    name: "JavaScript Course With Certification: Unlocking the Power of JavaScript",
    issuer: "Scaler",
    date: "June 2026",
    category: "Web Development",
    color: "#f59e0b",
    glow: "rgba(245, 158, 11, 0.2)",
    skills: ["JavaScript", "ES6+", "Web Development", "Frontend Development", "OOP", "Functional Programming"],
    summary: "Comprehensive JavaScript course covering modern ES6+ concepts and practical web development.",
    voiceText:
      "Completed Scaler's comprehensive JavaScript certification in June 2026, unlocking the power of modern ES6 plus concepts and practical web development.",
    image: "/images/certs/scaler-js.png",
  },
  {
    id: "ibm-se",
    name: "Introduction to Software Engineering",
    issuer: "IBM",
    date: "May 2026",
    category: "Software Engineering",
    credentialId: "05S71RII2FLU",
    color: "#3b82f6",
    glow: "rgba(59, 130, 246, 0.2)",
    skills: ["Software Engineering", "SDLC", "Agile Development", "Software Design"],
    summary:
      "Introduction to software engineering principles, SDLC, software design, testing methodologies, and modern development workflows.",
    voiceText:
      "Introduction to Software Engineering by IBM. Completed in May 2026. This certification covered software engineering fundamentals, software development lifecycle, testing methodologies, and modern development practices.",
    image: "/images/certs/ibm-se.png",
  },
  {
    id: "forage-jpmc",
    name: "Advanced Software Engineering Job Simulation",
    issuer: "JPMorgan Chase & Co. / Forage",
    date: "May 2026",
    category: "Backend Engineering",
    credentialId: "6a06cd5294b66b035716b05c",
    color: "#10b981",
    glow: "rgba(16, 185, 129, 0.2)",
    skills: ["Java", "Spring Boot", "Apache Kafka", "REST APIs", "JPA", "Hibernate"],
    summary: "Enterprise backend engineering simulation focused on scalable software systems.",
    voiceText:
      "Completed JPMorgan Chase and Co's Advanced Software Engineering Job Simulation via Forage in May 2026, focusing on enterprise backend engineering and scalable systems.",
    image: "/images/certs/forage-jpmc.png",
  },
  {
    id: "google-genai",
    name: "Introduction to Generative AI",
    issuer: "Google Cloud",
    date: "May 2026",
    category: "Artificial Intelligence",
    color: "#ef4444",
    glow: "rgba(239, 68, 68, 0.2)",
    skills: ["Generative AI", "Artificial Intelligence", "Prompt Engineering"],
    summary: "Fundamentals of Generative AI, LLMs, prompt engineering, and AI applications.",
    voiceText:
      "Earned Google Cloud's Introduction to Generative AI certification in May 2026, covering LLMs, prompt engineering, and artificial intelligence fundamentals.",
    image: "/images/certs/google-genai.png",
  },
  {
    id: "nptel-forests",
    name: "Forests and their Management",
    issuer: "IIT Kanpur (NPTEL)",
    date: "January 2026",
    category: "Environmental Studies",
    credentialId: "NPTEL26BT23S585704177",
    color: "#22c55e",
    glow: "rgba(34, 197, 94, 0.2)",
    skills: ["Sustainable Forest Management", "Biodiversity Conservation", "Environmental Sustainability"],
    summary: "Successfully completed NPTEL certification with 99% score.",
    voiceText:
      "Achieved a 99% score in the Forests and their Management certification from IIT Kanpur via NPTEL in January 2026, mastering environmental sustainability concepts.",
    image: "/images/certs/nptel-forests.png",
  },
  {
    id: "ibm-ai",
    name: "IBM Introduction to Artificial Intelligence (AI)",
    issuer: "IBM",
    date: "2026",
    category: "Artificial Intelligence",
    credentialId: "2V74VIF3AH2U",
    color: "#06b6d4",
    glow: "rgba(6, 182, 212, 0.2)",
    skills: ["Machine Learning Fundamentals", "Neural Networks", "AI Ethics", "Model Evaluation"],
    summary: "Comprehensive introduction to AI covering machine learning, neural networks, and real-world applications.",
    voiceText:
      "Completed IBM's Introduction to Artificial Intelligence program covering machine learning fundamentals, neural networks, and AI ethics concepts.",
    image: "/images/certs/ibm-ai.png",
  },
];

export const experiences: Experience[] = [
  {
    id: "pseudomonas-conf",
    role: "Student Coordinator",
    org: "Pseudomonas International Conference — VIT Chennai",
    duration: "Dec 2026",
    type: "Event Management",
    color: "#06b6d4",
    glow: "rgba(6, 182, 212, 0.2)",
    icon: "🌐",
    description:
      "Coordinated student volunteers and logistical operations for an international scientific conference.",
    responsibilities: [
      "Coordinate accommodation and transportation for national and international delegates",
      "Manage volunteer assignments",
      "Coordinate guest movement between accommodation and conference venues",
      "Support hospitality and conference operations",
      "Assist with cultural showcase coordination",
    ],
    achievements: [
      "Supported seamless hospitality and delegate operations for an international conference",
    ],
    impact: "Enabled smooth logistics and delegate experience across national and international guests at VIT Chennai.",
    skills: ["Event Management", "Leadership", "Communication"],
    voiceText:
      "In December 2026, I served as Student Coordinator for the Pseudomonas International Conference at VIT Chennai, coordinating accommodation, transport, volunteers, and hospitality for national and international delegates.",
  },
  {
    id: "sentrix-robotics",
    role: "Digital Marketing Executive",
    org: "Sentrix Robotics Pvt. Ltd.",
    duration: "Sep 2026 – Present",
    type: "Marketing",
    color: "#f59e0b",
    glow: "rgba(245, 158, 11, 0.22)",
    icon: "🤖",
    description:
      "Working with a Physical AI and robotics startup, managing its digital presence, content strategy, social media and technical community initiatives.",
    responsibilities: [
      "Manage the company's LinkedIn and X presence",
      "Handle website updates and digital content",
      "Design promotional and technical marketing creatives",
      "Manage the company's Paper Club initiative",
      "Coordinate student researchers presenting papers on Physical AI, robotics and humanoids",
      "Support technical community building and brand positioning",
    ],
    achievements: [
      "Contributed to a reported 700% increase in social outreach",
      "Managed the Paper Club initiative connecting student researchers across Physical AI and robotics",
    ],
    impact: "Strengthened brand positioning and technical community outreach for a Physical AI and robotics startup.",
    skills: [
      "Digital Marketing",
      "Content Strategy",
      "Social Media Management",
      "Graphic Design",
      "Community Management",
      "Robotics",
      "Physical AI",
    ],
    voiceText:
      "As Digital Marketing Executive at Sentrix Robotics since September 2026, I manage LinkedIn, X, website updates, creatives, and the Paper Club initiative, contributing to a reported 700 percent increase in social outreach.",
  },
  {
    id: "fyi-hr",
    role: "Head of Human Resources",
    org: "Fraternity of Young Innovators (FYI) — VIT Chennai",
    duration: "May 2026 – Present",
    type: "Leadership",
    color: "#f97316",
    glow: "rgba(249, 115, 22, 0.2)",
    icon: "👥",
    description:
      "Leading HR operations for a student organization comprising over 200 members.",
    responsibilities: [
      "Lead recruitment and interview processes",
      "Coordinate department heads and student volunteers",
      "Manage member engagement and organizational culture",
      "Support planning and execution of 30+ student events",
    ],
    achievements: [
      "Coordinated recruitment involving 210 applications and seven interview panels",
      "Supported planning and execution across 30+ student events",
    ],
    impact: "Strengthened talent pipeline, engagement, and organizational culture across a 200+ member student society.",
    skills: ["Leadership", "Communication", "Community Management", "Event Management"],
    voiceText:
      "As Head of Human Resources at FYI VIT Chennai since May 2026, I lead HR operations for over 200 members, coordinating recruitment with 210 applications and seven interview panels, and supporting 30 plus student events.",
  },
  {
    id: "nexus-os",
    role: "Open Source Developer",
    org: "Nexus Spring of Code",
    duration: "Apr 2026 – Present",
    type: "Technical",
    color: "#3b82f6",
    glow: "rgba(59, 130, 246, 0.2)",
    icon: "💻",
    responsibilities: [
      "Contributing to open-source projects",
      "Handling bug fixes and feature development",
      "Engaging in collaborative software engineering",
    ],
    achievements: [
      "Merged multiple pull requests in live repositories",
    ],
    impact: "Improved open-source software reliability and feature sets.",
    voiceText:
      "Since April 2026, I have been an Open Source Developer for Nexus Spring of Code, contributing to live repositories, squashing bugs, and developing new features.",
  },
  {
    id: "communique-gsa",
    role: "Google Student Ambassador Program Intern",
    org: "Communiqué",
    duration: "Oct 2026 – Present",
    type: "Community",
    color: "#34d399",
    glow: "rgba(52, 211, 153, 0.2)",
    icon: "🚀",
    description:
      "Working on initiatives associated with the Google Student Ambassador Program, supporting student engagement, product awareness and campus-level activities.",
    responsibilities: [
      "Coordinate student engagement initiatives",
      "Support Google product awareness campaigns",
      "Assist with campus events and product demonstrations",
      "Coordinate student participation and feedback",
      "Support promotional and community-building activities",
    ],
    achievements: [
      "Supported campus-level product awareness and student engagement initiatives",
    ],
    impact: "Connected students with Google product initiatives and campus-level learning activities.",
    skills: ["Community Management", "Communication", "Event Management", "Digital Marketing"],
    voiceText:
      "At Communiqué, since October 2026, I have worked on initiatives associated with the Google Student Ambassador Program, supporting student engagement, product awareness campaigns, and campus events.",
  },
  {
    id: "goated-builders",
    role: "Co-Founder",
    org: "The Goated Builders",
    duration: "Dec 2026 – Present",
    type: "Entrepreneurship",
    color: "#ec4899",
    glow: "rgba(236, 72, 153, 0.2)",
    icon: "🏗️",
    description:
      "Co-founded a digital agency focused on website development, digital marketing and branding solutions for small businesses.",
    responsibilities: [
      "Develop websites for small businesses",
      "Manage client communication and project delivery",
      "Contribute to brand identity and digital marketing strategies",
      "Build customized digital solutions for businesses",
    ],
    achievements: [
      "Acquired three clients during the first month",
    ],
    impact: "Delivered tailored websites, branding, and digital marketing solutions to help small businesses grow.",
    skills: ["Entrepreneurship", "Web Development", "Digital Marketing", "Branding", "Client Management"],
    voiceText:
      "As Co-Founder of The Goated Builders, I build websites, branding, and digital marketing solutions for small businesses. We acquired three clients during our first month.",
  },
  {
    id: "music-club",
    role: "Core Member",
    org: "Music Club VITCC",
    duration: "Oct 2025 – Present",
    type: "Creative",
    color: "#a78bfa",
    glow: "rgba(167, 139, 250, 0.2)",
    icon: "🎤",
    responsibilities: [
      "Active participant in rap battles and performances",
      "Organizing music events and creative initiatives",
    ],
    achievements: [
      "Performed at multiple university level stages",
    ],
    impact: "Fostered a thriving musical community and enhanced campus cultural life.",
    voiceText:
      "As a Core Member of the Music Club at VIT Chennai since October 2025, I actively participate in rap battles, stage performances, and organize creative music events.",
  },
  {
    id: "vibrance-stage",
    role: "Stage Committee Coordinator",
    org: "VIBRANCE 2026 — VIT Chennai Cultural Fest",
    duration: "2025 – 2026",
    type: "Event Management",
    color: "#a78bfa",
    glow: "rgba(167, 139, 250, 0.2)",
    icon: "🎪",
    responsibilities: [
      "Coordinating stage operations for 3-day cultural festival",
      "Managing artist schedules, sound checks, and technical setup",
      "Leading a team of 30+ stage crew members",
      "Liaising between artists, organizers, and technical teams",
    ],
    achievements: [
      "Successfully managed 15+ performances across main and side stages",
      "Zero technical failures across all events",
      "Coordinated with 50+ artists and performers",
    ],
    impact: "Delivered a flawless festival experience for 10,000+ attendees at VIBRANCE 2026.",
    voiceText:
      "As Stage Committee Coordinator for VIBRANCE 2026, I managed stage operations, artist coordination, and technical setup for VIT Chennai's biggest cultural festival.",
  },
  {
    id: "workshop-coordinator",
    role: "Student Coordinator",
    org: "Quantum Deep Learning and AI Workshop",
    duration: "2025",
    type: "Technical",
    color: "#34d399",
    glow: "rgba(52, 211, 153, 0.2)",
    icon: "🔧",
    responsibilities: [
      "Coordinated workshop logistics",
      "Managed participant communication and engagement",
      "Organized technical execution of the event",
      "Led team coordination efforts",
    ],
    achievements: [
      "Successfully delivered the Quantum Deep Learning workshop",
      "Managed end-to-end event execution",
    ],
    impact: "Upskilled students in cutting-edge Quantum AI technologies through hands-on workshop experiences.",
    voiceText:
      "As Student Coordinator for the Quantum Deep Learning and AI Workshop in 2025, I managed logistics, participant communication, and execution for advanced technical sessions.",
  },
  {
    id: "ai-club",
    role: "Member of Management",
    org: "Artificial Intelligence Club VIT Chennai",
    duration: "Sep 2025",
    type: "Management",
    color: "#06b6d4",
    glow: "rgba(6, 182, 212, 0.2)",
    icon: "🧠",
    responsibilities: [
      "Participated in AI-focused events and workshops",
      "Managed technical community initiatives",
    ],
    achievements: [
      "Supported large-scale technical workshops",
    ],
    impact: "Helped build a strong AI learning ecosystem on campus.",
    voiceText:
      "In September 2025, I served as a Management Member for the AI Club at VIT Chennai, organizing workshops and leading technical community initiatives.",
  },
  {
    id: "pandora-events",
    role: "Chief Financial Officer (CFO)",
    org: "Pandora Event Management",
    duration: "Aug 2024 – Present",
    type: "Leadership",
    color: "#10b981",
    glow: "rgba(16, 185, 129, 0.2)",
    icon: "💼",
    description:
      "Managing financial planning and business operations for an event management startup.",
    responsibilities: [
      "Oversee event budgeting and financial planning",
      "Manage revenue, expenses and profitability",
      "Support business strategy and operational decisions",
    ],
    achievements: [
      "Contributed to events generating ₹8 lakh+ revenue",
      "Achieved ₹4 lakh+ net profit across two editions",
      "Supported events with 800+ attendees",
    ],
    impact: "Drove sustainable profitability and disciplined financial execution across flagship live events.",
    skills: ["Financial Planning", "Budgeting", "Business Strategy", "Event Management", "Leadership"],
    voiceText:
      "As Chief Financial Officer of Pandora Event Management since August 2024, I oversee event budgeting, revenue, and strategy across events generating over 8 lakh rupees in revenue, 4 lakh plus net profit across two editions, and 800 plus attendees.",
  },
  {
    id: "fyi-committee",
    role: "Committee Member",
    org: "Fraternity of Young Innovators (FYI)",
    duration: "Oct 2024 – Mar 2026",
    type: "Management",
    color: "#fb923c",
    glow: "rgba(251, 146, 60, 0.2)",
    icon: "🤝",
    responsibilities: [
      "Contributed to organizational planning and execution",
      "Assisted in coordinating technical and non-technical events",
    ],
    achievements: [
      "Supported continuous operations before promotion to Head of HR",
    ],
    impact: "Laid the foundation for strong organizational processes within the society.",
    voiceText:
      "Before becoming Head of HR, I served as a Committee Member at FYI from October 2024 to March 2026, contributing to organizational planning and event execution.",
  },
  {
    id: "wakhra-punjab",
    role: "Member of Cultural Department",
    org: "Wakhra Punjab Club",
    duration: "Sep 2024 – Apr 2025",
    type: "Cultural",
    color: "#f59e0b",
    glow: "rgba(245, 158, 11, 0.2)",
    icon: "🎭",
    responsibilities: [
      "Contributed to cultural events and performances",
      "Supported community building activities",
    ],
    achievements: [
      "Successfully executed major cultural showcases",
    ],
    impact: "Preserved and celebrated regional culture within the university.",
    voiceText:
      "From September 2024 to April 2025, I was a member of the Cultural Department at the Wakhra Punjab Club, contributing to regional performances and community events.",
  },
];

export const leadership: LeadershipRole[] = [
  {
    id: "hr-head",
    role: "HR Head",
    org: "FYI — VIT Chennai",
    color: "#f97316",
    duration: "May 2026–Present",
    desc: "Leading HR operations for 200+ member society; 210 applications, 7 interview panels, 30+ student events.",
  },
  {
    id: "pandora-cfo",
    role: "CFO",
    org: "Pandora Event Mgmt",
    color: "#10b981",
    duration: "Aug 2024–Present",
    desc: "Managing budgeting and strategy; ₹8L+ revenue, ₹4L+ net profit across two editions, 800+ attendees.",
  },
  {
    id: "goated-cofounder",
    role: "Co-Founder",
    org: "The Goated Builders",
    color: "#ec4899",
    duration: "Dec 2026–Present",
    desc: "Digital agency for web development, branding & marketing; acquired 3 clients in the first month.",
  },
  {
    id: "pseudomonas-coord",
    role: "Student Coordinator",
    org: "Pseudomonas Intl. Conf.",
    color: "#06b6d4",
    duration: "Dec 2026",
    desc: "Coordinated delegates, volunteers, hospitality & logistics for an international conference.",
  },
  {
    id: "stage-coord",
    role: "Stage Coordinator",
    org: "VIBRANCE 2026",
    color: "#a78bfa",
    duration: "2025–2026",
    desc: "Coordinating stage and event operations for annual cultural fest.",
  },
  {
    id: "quantum-ai-coord",
    role: "Student Coordinator",
    org: "QDLAI Workshop",
    color: "#34d399",
    duration: "2025",
    desc: "Managed end-to-end workshop coordination, communication, and execution.",
  },
  {
    id: "communique-gsa",
    role: "GSA Program Intern",
    org: "Communiqué",
    color: "#60a5fa",
    duration: "Oct 2026–Present",
    desc: "Supporting Google Student Ambassador Program initiatives, campus events, and student engagement.",
  },
  {
    id: "workshop-lead",
    role: "Workshop Lead",
    org: "FYI Technical",
    color: "#fbbf24",
    duration: "2023–2024",
    desc: "Organizing technical workshops and skill development sessions.",
  },
];

export const skills: Record<"frontend" | "backend" | "databases" | "aiml" | "tools" | "business", Skill[]> = {
  frontend: [
    { name: "React.js", experienceLevel: "PRODUCTION READY", projectsUsed: 5, yearsUsed: "2+", color: "#61dafb", type: "UI Library" },
    { name: "Next.js", experienceLevel: "ADVANCED", projectsUsed: 3, yearsUsed: "1+", color: "#ffffff", type: "Framework" },
    { name: "TypeScript", experienceLevel: "ADVANCED", projectsUsed: 4, yearsUsed: "1+", color: "#3178c6", type: "Language" },
    { name: "Tailwind CSS", experienceLevel: "PRODUCTION READY", projectsUsed: 5, yearsUsed: "2+", color: "#38bdf8", type: "Styling" },
    { name: "Vite", experienceLevel: "INTERMEDIATE", projectsUsed: 1, color: "#a78bfa", type: "Build Tool" },
    { name: "HTML/CSS", experienceLevel: "PRODUCTION READY", projectsUsed: 8, yearsUsed: "3+", color: "#e34f26", type: "Core Web" },
    { name: "JavaScript", experienceLevel: "ADVANCED", projectsUsed: 6, yearsUsed: "3+", color: "#f7df1e", type: "Language" },
  ],
  backend: [
    { name: "FastAPI", experienceLevel: "INTERMEDIATE", projectsUsed: 1, color: "#009688", type: "API Framework" },
    { name: "Python", experienceLevel: "ADVANCED", projectsUsed: 5, yearsUsed: "2+", color: "#3572a5", type: "Language" },
    { name: "SQLAlchemy", experienceLevel: "INTERMEDIATE", projectsUsed: 1, color: "#ef4444", type: "ORM" },
    { name: "REST APIs", experienceLevel: "ADVANCED", projectsUsed: 2, color: "#60a5fa", type: "Architecture" },
    { name: "Java", experienceLevel: "ADVANCED", projectsUsed: 3, yearsUsed: "2+", color: "#f89820", type: "Language" },
    { name: "Spring Boot", experienceLevel: "ADVANCED", projectsUsed: 2, yearsUsed: "1+", color: "#6db33f", type: "Framework" },
    { name: "Node.js", experienceLevel: "ADVANCED", projectsUsed: 3, yearsUsed: "1+", color: "#339933", type: "Runtime" },
    { name: "Apache Kafka", experienceLevel: "INTERMEDIATE", projectsUsed: 1, yearsUsed: "<1", color: "#94a3b8", type: "Streaming" },
    { name: "C/C++", experienceLevel: "ADVANCED", projectsUsed: 3, yearsUsed: "2+", color: "#659ad2", type: "Language" },
  ],
  databases: [
    { name: "PostgreSQL", experienceLevel: "ADVANCED", projectsUsed: 2, yearsUsed: "1+", color: "#336791", type: "Relational DB" },
    { name: "SQLite", experienceLevel: "INTERMEDIATE", projectsUsed: 1, color: "#38bdf8", type: "Embedded DB" },
    { name: "Supabase", experienceLevel: "INTERMEDIATE", projectsUsed: 1, color: "#3ecf8e", type: "BaaS / DB" },
    { name: "MongoDB", experienceLevel: "ADVANCED", projectsUsed: 3, yearsUsed: "1+", color: "#47a248", type: "NoSQL DB" },
    { name: "Oracle SQL", experienceLevel: "ADVANCED", projectsUsed: 2, yearsUsed: "1+", color: "#f80000", type: "Relational DB" },
    { name: "PL/SQL", experienceLevel: "ADVANCED", projectsUsed: 1, yearsUsed: "1+", color: "#ef4444", type: "Procedural SQL" },
  ],
  aiml: [
    { name: "Machine Learning", experienceLevel: "INTERMEDIATE", projectsUsed: 2, yearsUsed: "1+", color: "#ff6f00", type: "AI Domain" },
    { name: "Gemini API", experienceLevel: "INTERMEDIATE", projectsUsed: 1, color: "#60a5fa", type: "LLM API" },
    { name: "A* Search", experienceLevel: "INTERMEDIATE", projectsUsed: 1, color: "#f43f5e", type: "Algorithm" },
    { name: "TensorFlow", experienceLevel: "INTERMEDIATE", projectsUsed: 1, yearsUsed: "<1", color: "#ff6f00", type: "ML Library" },
    { name: "Computer Vision", experienceLevel: "INTERMEDIATE", projectsUsed: 1, yearsUsed: "<1", color: "#00bcd4", type: "AI Domain" },
    { name: "NLP Basics", experienceLevel: "INTERMEDIATE", projectsUsed: 1, yearsUsed: "<1", color: "#9c27b0", type: "AI Domain" },
  ],
  tools: [
    { name: "Git/GitHub", experienceLevel: "PRODUCTION READY", projectsUsed: 8, yearsUsed: "3+", color: "#f05032", type: "Version Control" },
    { name: "AWS", experienceLevel: "INTERMEDIATE", projectsUsed: 1, color: "#f59e0b", type: "Cloud Platform" },
    { name: "Amazon S3", experienceLevel: "INTERMEDIATE", projectsUsed: 1, color: "#fb923c", type: "Object Storage" },
    { name: "Clerk", experienceLevel: "INTERMEDIATE", projectsUsed: 1, color: "#a78bfa", type: "Authentication" },
    { name: "Vercel", experienceLevel: "ADVANCED", color: "#e2e8f0", type: "Deployment" },
    { name: "Arduino/ESP32", experienceLevel: "ADVANCED", projectsUsed: 2, yearsUsed: "1+", color: "#00979d", type: "IoT Hardware" },
    { name: "VS Code", experienceLevel: "PRODUCTION READY", projectsUsed: 10, yearsUsed: "3+", color: "#007acc", type: "Editor" },
    { name: "Postman", experienceLevel: "ADVANCED", projectsUsed: 4, yearsUsed: "2+", color: "#ff6c37", type: "API Testing" },
    { name: "Docker", experienceLevel: "INTERMEDIATE", projectsUsed: 1, yearsUsed: "<1", color: "#2496ed", type: "Containers" },
    { name: "Linux", experienceLevel: "INTERMEDIATE", projectsUsed: 3, yearsUsed: "1+", color: "#fcc624", type: "OS" },
  ],
  business: [
    { name: "Product Thinking", experienceLevel: "INTERMEDIATE", color: "#f59e0b", type: "Strategy" },
    { name: "Digital Marketing", experienceLevel: "ADVANCED", color: "#f97316", type: "Growth" },
    { name: "Business Strategy", experienceLevel: "INTERMEDIATE", color: "#fbbf24", type: "Strategy" },
    { name: "Financial Planning", experienceLevel: "ADVANCED", color: "#10b981", type: "Finance" },
    { name: "Leadership", experienceLevel: "ADVANCED", color: "#a78bfa", type: "Management" },
    { name: "Client Management", experienceLevel: "INTERMEDIATE", color: "#06b6d4", type: "Agency" },
    { name: "Event Management", experienceLevel: "ADVANCED", color: "#34d399", type: "Operations" },
    { name: "Community Management", experienceLevel: "ADVANCED", color: "#60a5fa", type: "Community" },
    { name: "Communication", experienceLevel: "ADVANCED", color: "#f472b6", type: "Professional" },
    { name: "Entrepreneurship", experienceLevel: "INTERMEDIATE", color: "#ec4899", type: "Business" },
  ],
};

export const patents: Patent[] = [
  {
    id: "in-202641111183",
    title: "A System and Method for Civic Infrastructure Monitoring",
    applicationNumber: "202641111183",
    status: "PUBLISHED",
    statusNote: "Published Patent Application (Not a Granted Patent)",
    patentOffice: "Intellectual Property India",
    fieldOfInvention: "Electronics",
    applicationType: "Ordinary Application",
    filingDate: "16 September 2026",
    publicationDate: "25 September 2026",
    publicationBasis: "U/S 11A",
    requestForExaminationDate: "18 September 2026",
    applicant: "Vellore Institute of Technology, Chennai",
    inventors: [
      "Dhruv Wadhwa",
      "Ayushi Singh",
      "Nirvik Goswami",
      "Dhanika Bhat",
      "Yash Gharat",
    ],
    researchDomain: [
      "Smart City Infrastructure",
      "Civic Infrastructure Monitoring",
      "Electronics",
    ],
    role: "Co-inventor",
    voiceText:
      "Published Indian patent application titled A System and Method for Civic Infrastructure Monitoring, application number 202641111183, filed on 16 September 2026 and published on 25 September 2026 with Vellore Institute of Technology, Chennai. This is a published patent application, not yet a granted patent.",
    color: "#06b6d4",
    glow: "rgba(6, 182, 212, 0.25)",
  },
];

export const achievements: Achievement[] = [
  {
    id: "patent-civic-monitoring",
    title: "Published Patent — Civic Infrastructure Monitoring",
    subtitle: "App No. 202641111183 • 25 Sep 2026",
    description:
      'Co-inventor of a published Indian patent application titled "A System and Method for Civic Infrastructure Monitoring," with Vellore Institute of Technology, Chennai, published on 25 September 2026.',
    category: "Research & Intellectual Property",
    iconName: "FileText",
    color: "#06b6d4",
  },
  {
    id: "mckinsey-forward",
    title: "McKinsey Forward Program Completion",
    subtitle: "McKinsey & Company • Dec 2026",
    category: "Certification",
    iconName: "GraduationCap",
    color: "#fbbf24",
  },
  {
    id: "gsa-intern",
    title: "Google Student Ambassador Program Internship",
    subtitle: "Communiqué",
    category: "Leadership",
    iconName: "Star",
    color: "#34d399",
  },
  {
    id: "fyi-hr-head",
    title: "Head of HR — FYI",
    subtitle: "200+ members • 210 applicants • 30+ events",
    category: "Leadership",
    iconName: "Users",
    color: "#f97316",
  },
  {
    id: "live-performances",
    title: "25+ Live Music Performances",
    subtitle: "Campus & festival stages",
    category: "Music",
    iconName: "Mic2",
    color: "#f59e0b",
  },
  {
    id: "rap-battle-winner",
    title: "VIT Rap Battle Winner",
    subtitle: "1st Prize — Music Club VITC",
    category: "Music",
    iconName: "Trophy",
    color: "#ef4444",
  },
  {
    id: "pandora-revenue",
    title: "₹8L+ Event Revenue",
    subtitle: "Pandora Event Management",
    category: "Business",
    iconName: "TrendingUp",
    color: "#10b981",
  },
  {
    id: "pandora-profit",
    title: "₹4L+ Event Net Profit",
    subtitle: "Across two editions",
    category: "Business",
    iconName: "Briefcase",
    color: "#22c55e",
  },
  {
    id: "pandora-attendees",
    title: "800+ Event Attendees",
    subtitle: "Pandora Event Management",
    category: "Business",
    iconName: "Users",
    color: "#06b6d4",
  },
  {
    id: "agency-clients",
    title: "Three Agency Clients in the First Month",
    subtitle: "The Goated Builders",
    category: "Business",
    iconName: "Code",
    color: "#ec4899",
  },
  {
    id: "intl-conf-coord",
    title: "International Conference Student Coordinator",
    subtitle: "Pseudomonas Intl. Conf. • VIT Chennai",
    category: "Leadership",
    iconName: "Globe",
    color: "#60a5fa",
  },
  {
    id: "open-source",
    title: "Open Source Contributor",
    subtitle: "Nexus Spring of Code",
    category: "Tech",
    iconName: "Code",
    color: "#8b5cf6",
  },
  {
    id: "ai-workshop-coord",
    title: "Student Coordinator — AI Workshop",
    subtitle: "Quantum Deep Learning & AI Workshop",
    category: "Tech",
    iconName: "Cpu",
    color: "#06b6d4",
  },
];

export const hobbies: Hobby[] = [
  {
    id: "rap",
    name: "Rap & Hip-Hop",
    icon: "🎤",
    color: "#ef4444",
    glow: "rgba(239, 68, 68, 0.3)",
    description: "Writing and performing original rap tracks. Won 1st Prize at VITC Rap Battle awarded by Music Club VITC.",
    achievements: ["1st Prize — VITC Rap Battle", "Multiple campus performances", "Original track compositions"],
    vibe: "The pen is my instrument. Every bar is a line of code for the soul.",
  },
  {
    id: "music-production",
    name: "Music Production",
    icon: "🎛️",
    color: "#f59e0b",
    glow: "rgba(245, 158, 11, 0.3)",
    description: "Producing beats and tracks in FL Studio. The DAW is second nature — this portfolio theme isn't a coincidence.",
    achievements: ["Self-produced multiple tracks", "FL Studio power user", "Beat-making for campus events"],
    vibe: "FL Studio is my second home. Every plugin is a tool, every track is a story.",
  },
  {
    id: "public-speaking",
    name: "Public Speaking",
    icon: "🎙️",
    color: "#a78bfa",
    glow: "rgba(167, 139, 250, 0.3)",
    description: "Hosting events, MCing shows, and delivering impactful presentations to large audiences.",
    achievements: ["MC at VIBRANCE 2026", "Multiple event hosting credits", "Workshop facilitation"],
    vibe: "The stage is where code meets confidence. I speak to inspire, inform, and entertain.",
  },
  {
    id: "event-hosting",
    name: "Event Hosting",
    icon: "🎪",
    color: "#34d399",
    glow: "rgba(52, 211, 153, 0.3)",
    description: "Professional event hosting and MC duties at major college fests and technical events.",
    achievements: ["VIBRANCE Stage Coordinator", "FYI Events Lead", "Workshop Organizer"],
    vibe: "Every event is a production. I'm the producer, director, and performer.",
  },
  {
    id: "gym",
    name: "Gym & Fitness",
    icon: "💪",
    color: "#fb923c",
    glow: "rgba(251, 146, 60, 0.3)",
    description: "Consistent gym-goer. Discipline in fitness translates directly to discipline in code.",
    achievements: ["Consistent 5x/week training", "Progressive overload mindset", "Mental clarity through physical discipline"],
    vibe: "Iron sharpens iron. The gym is where I debug my mind.",
  },
  {
    id: "content-creation",
    name: "Content Creation",
    icon: "📱",
    color: "#60a5fa",
    glow: "rgba(96, 165, 250, 0.3)",
    description: "Creating content across platforms — music, tech, and lifestyle content that merges all passions.",
    achievements: ["Multi-platform presence", "@wadhwave on Instagram", "YouTube content pipeline"],
    vibe: "Content is just storytelling at scale. Every post is a mini-production.",
  },
];

export const musicData = {
  artistName: "WADHWAVE",
  altName: "DHRUV",
  tagline: "Where Code Meets Culture",
  bio: "WADHWAVE is the musical alter ego of Dhruv Wadhwa — a rapper, beat-maker, and performer who sees music production as just another form of creative engineering. Winning the VITC Rap Battle was just the beginning.",
  stats: {
    performances: "25+",
    rapBattlesWon: "1",
    tracksReleased: "3+",
    inProgress: "3",
  },
  achievements: [
    "🏆 1st Prize — VITC Rap Battle (Music Club VITC)",
    "🎤 Live performances at VIBRANCE 2026",
    "🎛️ Self-produced beats in FL Studio",
    "🎙️ MC at multiple campus events",
    "📻 Original tracks in production",
  ],
  platforms: {
    spotify: socialLinks.spotify,
    youtube: socialLinks.youtube,
    instagram: socialLinks.wadhwave,
  },
  spotifyEmbedUrl: `https://open.spotify.com/embed/artist/${socialLinks.spotifyArtistId}?utm_source=generator&theme=0`,
  tracks: [
    {
      title: "Session Active",
      duration: "3:14",
      status: "In Production",
      bpm: 140,
    },
    {
      title: "Stack Overflow",
      duration: "2:47",
      status: "Demo",
      bpm: 128,
    },
    {
      title: "Compile & Conquer",
      duration: "3:52",
      status: "In Production",
      bpm: 144,
    },
  ],
  liveSetlog: [
    { date: "Feb 26", event: "VIBRANCE 2026 Mainstage", venue: "VIT Chennai", dimmed: false },
    { date: "Oct 25", event: "VITC Rap Battle Finals", venue: "Amphitheatre", dimmed: false },
    { date: "Sep 25", event: "Music Club Orientation", venue: "AB1", dimmed: true },
  ],
};

// Dynamically calculated statistics derived from actual portfolio data
const allSkillEntries = Object.values(skills).flat();

export const sessionStats = {
  projectsShowcased: projects.length,
  patents: patents.length,
  certifications: certificates.length,
  experiences: experiences.length,
  leadershipRoles: leadership.length,
  techStack: allSkillEntries.length,
  technicalSkills:
    skills.frontend.length +
    skills.backend.length +
    skills.databases.length +
    skills.aiml.length +
    skills.tools.length,
  businessSkills: skills.business.length,
  achievements: achievements.length,
  performances: musicData.stats.performances,
};

export const sessionNotes = {
  currentFocus: "Building AI Products",
  currentStatus: "Open To Opportunities",
  latestProject: projects[0]?.title ?? "DocuForge AI",
  currentBPM: Number(profile.tempo),
};
