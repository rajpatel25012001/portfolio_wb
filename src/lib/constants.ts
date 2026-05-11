// ============================================
// DATA CONSTANTS — Raj Patel Portfolio
// Single source of truth for all content
// ============================================

export const SITE_CONFIG = {
  name: "Raj Patel",
  title: "AI-First Full Stack Developer",
  description:
    "Computer Science Engineering student, MERN Stack Developer, Frontend Engineer, and AI enthusiast building the future with code and intelligence.",
  url: "https://rajpatel.dev",
  email: "raj@rajpatel.dev",
  location: "India",
};

export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "AI Work", href: "#ai-work" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const SOCIAL_LINKS = [
  {
    label: "GitHub",
    href: "https://github.com/rajpatel",
    icon: "github",
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/rajpatel",
    icon: "linkedin",
  },
  {
    label: "Twitter",
    href: "https://twitter.com/rajpatel",
    icon: "twitter",
  },
  {
    label: "Email",
    href: "mailto:raj@rajpatel.dev",
    icon: "mail",
  },
];

export const HERO_CONTENT = {
  greeting: "Hello, I'm",
  name: "Raj Patel",
  roles: [
    "Full Stack Developer",
    "Frontend Engineer",
    "AI Enthusiast",
    "Creative Technologist",
    "MERN Stack Developer",
  ],
  description:
    "I build premium digital experiences powered by modern web technologies and AI. Specializing in React, Next.js, and intelligent systems that push the boundaries of what's possible.",
  cta: {
    primary: { label: "View My Work", href: "#projects" },
    secondary: { label: "Get In Touch", href: "#contact" },
  },
  stats: [
    { value: "10+", label: "Projects Built" },
    { value: "2+", label: "Years Experience" },
    { value: "5+", label: "AI Tools Mastered" },
    { value: "100%", label: "Passion Driven" },
  ],
};

export const ABOUT_CONTENT = {
  headline: "Building the Future with Code & AI",
  description: [
    "I'm Raj Patel — a Computer Science Engineering student with an obsessive focus on crafting premium digital experiences. My journey spans full-stack development, frontend engineering, and the exciting world of artificial intelligence.",
    "I believe the best software emerges at the intersection of beautiful design and powerful technology. Every project I build is an opportunity to push boundaries, experiment with AI workflows, and create something that genuinely helps people.",
    "When I'm not coding, I'm exploring new AI tools, contributing to open source, or mentoring fellow developers. I approach every challenge with curiosity and a builder's mindset.",
  ],
  journey: [
    {
      year: "2022",
      title: "Started CS Engineering",
      description: "Began my journey in Computer Science at GTU, diving deep into programming fundamentals and data structures.",
    },
    {
      year: "2023",
      title: "MERN Stack Mastery",
      description: "Built multiple full-stack applications, mastering MongoDB, Express, React, and Node.js ecosystems.",
    },
    {
      year: "2024",
      title: "AI-First Development",
      description: "Embraced AI-driven development workflows, integrating Claude, GPT, and other AI tools into my daily process.",
    },
    {
      year: "2025",
      title: "Building at Scale",
      description: "Working on production-grade applications, internships, and establishing myself as an AI-first developer.",
    },
  ],
};

export const SKILLS_DATA = {
  categories: [
    {
      title: "Frontend",
      icon: "🎨",
      color: "#6366f1",
      skills: [
        { name: "React", level: 92 },
        { name: "Next.js", level: 88 },
        { name: "TypeScript", level: 85 },
        { name: "Tailwind CSS", level: 95 },
        { name: "Framer Motion", level: 80 },
        { name: "HTML/CSS", level: 95 },
      ],
    },
    {
      title: "Backend",
      icon: "⚙️",
      color: "#8b5cf6",
      skills: [
        { name: "Node.js", level: 88 },
        { name: "Express.js", level: 85 },
        { name: "MongoDB", level: 82 },
        { name: "REST APIs", level: 90 },
        { name: "Prisma", level: 75 },
        { name: "Firebase", level: 78 },
      ],
    },
    {
      title: "AI & Tools",
      icon: "🤖",
      color: "#22d3ee",
      skills: [
        { name: "Claude AI", level: 90 },
        { name: "Prompt Engineering", level: 88 },
        { name: "ChatGPT/GPT-4", level: 85 },
        { name: "GitHub Copilot", level: 88 },
        { name: "AI Workflows", level: 82 },
        { name: "Cursor IDE", level: 85 },
      ],
    },
    {
      title: "Design & DevOps",
      icon: "✨",
      color: "#34d399",
      skills: [
        { name: "Figma", level: 80 },
        { name: "UI/UX Design", level: 78 },
        { name: "Git/GitHub", level: 90 },
        { name: "Vercel", level: 85 },
        { name: "VS Code", level: 95 },
        { name: "Linux/CLI", level: 75 },
      ],
    },
  ],
};

export const PROJECTS_DATA = [
  {
    title: "TiffinTrust",
    subtitle: "Connecting Home Cooks & Customers",
    description:
      "A full-stack platform connecting local home cooks with customers seeking authentic homemade meals. Features real-time order tracking, payment integration, and a review system.",
    problem: "People in urban areas lack access to affordable, trustworthy homemade food options.",
    techStack: ["React", "Node.js", "MongoDB", "Express", "Tailwind CSS"],
    aiUsage: "Used AI to generate UI components, optimize database queries, and write comprehensive test cases.",
    impact: "Streamlined the tiffin service discovery process for users in local communities.",
    github: "https://github.com/rajpatel/tiffintrust",
    live: "#",
    featured: true,
    color: "#6366f1",
  },
  {
    title: "GTU Chatbot",
    subtitle: "AI-Powered Academic Assistant",
    description:
      "An intelligent chatbot built for GTU university students to get instant answers about courses, schedules, exam patterns, and academic resources using natural language processing.",
    problem: "Students waste hours searching for university information across scattered sources.",
    techStack: ["React", "Node.js", "OpenAI API", "MongoDB", "Tailwind CSS"],
    aiUsage: "Core product — powered by GPT for natural language understanding and contextual academic responses.",
    impact: "Reduced student query resolution time and improved information accessibility.",
    github: "https://github.com/rajpatel/gtu-chatbot",
    live: "#",
    featured: true,
    color: "#8b5cf6",
  },
  {
    title: "Portfolio Website",
    subtitle: "Premium Developer Showcase",
    description:
      "This very portfolio — a premium, AI-themed developer showcase built with Next.js, Framer Motion, and Tailwind CSS. Designed to impress recruiters and showcase technical excellence.",
    problem: "Most developer portfolios look generic and fail to make a lasting impression.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    aiUsage: "AI-assisted design system creation, content writing, animation choreography, and code architecture.",
    impact: "A portfolio that positions me as a premium, AI-first developer.",
    github: "https://github.com/rajpatel/portfolio",
    live: "#",
    featured: true,
    color: "#22d3ee",
  },
  {
    title: "Smart Dustbin",
    subtitle: "IoT Waste Management System",
    description:
      "An IoT-based smart waste management system using ultrasonic sensors to monitor bin fill levels and notify collection services when bins need emptying.",
    problem: "Overflowing public dustbins create hygiene issues due to irregular collection schedules.",
    techStack: ["Arduino", "IoT Sensors", "C++", "Web Dashboard"],
    aiUsage: "AI-assisted circuit design optimization and sensor calibration algorithms.",
    impact: "Improved waste collection efficiency by automating fill-level monitoring.",
    github: "https://github.com/rajpatel/smart-dustbin",
    live: "#",
    featured: false,
    color: "#34d399",
  },
  {
    title: "Car Parking Sensor",
    subtitle: "Proximity Detection System",
    description:
      "An embedded systems project using ultrasonic sensors to detect obstacles while parking, providing visual and audio alerts for safe maneuvering.",
    problem: "Parking in tight spaces is challenging without proper proximity feedback.",
    techStack: ["Arduino", "Ultrasonic Sensors", "C++", "LED/Buzzer"],
    aiUsage: "Used AI to optimize distance calculation algorithms and calibrate sensor thresholds.",
    impact: "Practical embedded system demonstrating real-world IoT applications.",
    github: "https://github.com/rajpatel/car-parking-sensor",
    live: "#",
    featured: false,
    color: "#f472b6",
  },
  {
    title: "Travel Helper",
    subtitle: "Smart Trip Planning Tool",
    description:
      "A web application that helps travelers plan trips with AI-generated itineraries, budget tracking, and local recommendations based on preferences.",
    problem: "Trip planning is time-consuming and scattered across multiple platforms.",
    techStack: ["React", "Node.js", "OpenAI API", "MongoDB"],
    aiUsage: "AI generates personalized travel itineraries and local recommendations based on user preferences.",
    impact: "Simplified trip planning with intelligent, personalized suggestions.",
    github: "https://github.com/rajpatel/travel-helper",
    live: "#",
    featured: false,
    color: "#fb923c",
  },
];

export const AI_WORK_DATA = {
  headline: "AI-First Development",
  subtitle: "How I leverage artificial intelligence in every step of my development workflow",
  workflows: [
    {
      title: "AI-Assisted UI Generation",
      description:
        "I use Claude and GPT-4 to rapidly prototype UI components, generate design systems, and create responsive layouts. AI accelerates my frontend workflow by 3x.",
      icon: "🎨",
      tools: ["Claude AI", "GPT-4", "v0.dev"],
    },
    {
      title: "Prompt Engineering",
      description:
        "I craft precise, structured prompts to get optimal outputs from AI models. From system prompts to chain-of-thought reasoning, I treat prompt engineering as a core skill.",
      icon: "⚡",
      tools: ["Claude", "ChatGPT", "Custom Prompts"],
    },
    {
      title: "AI Code Architecture",
      description:
        "I use AI to design scalable architectures, review code quality, generate tests, and identify performance bottlenecks before they become problems.",
      icon: "🏗️",
      tools: ["GitHub Copilot", "Cursor", "Claude Code"],
    },
    {
      title: "Content & Documentation",
      description:
        "AI helps me write technical documentation, README files, API docs, and content that communicates complex ideas clearly and professionally.",
      icon: "📝",
      tools: ["Claude", "Notion AI", "Grammarly"],
    },
    {
      title: "AI Productivity Systems",
      description:
        "I've built personal AI-powered workflows for task management, code reviews, learning acceleration, and creative brainstorming.",
      icon: "🚀",
      tools: ["Custom GPTs", "Zapier AI", "Notion"],
    },
    {
      title: "AI Experimentation",
      description:
        "I constantly experiment with new AI models, APIs, and tools. I believe staying at the frontier of AI is essential for modern developers.",
      icon: "🧪",
      tools: ["Hugging Face", "Replicate", "OpenAI API"],
    },
  ],
  philosophy:
    "I don't just use AI tools — I think in AI. Every project starts with the question: how can intelligence make this better?",
};

export const EXPERIENCE_DATA = [
  {
    title: "AI Development Intern",
    company: "AI Startup",
    period: "2025 — Present",
    description:
      "Building AI-powered features and integrating machine learning models into production applications. Working on prompt engineering and AI workflow optimization.",
    highlights: [
      "Developed AI-driven user interfaces",
      "Optimized prompt engineering pipelines",
      "Built AI-assisted content generation tools",
    ],
    type: "internship",
  },
  {
    title: "Frontend Developer Intern",
    company: "Gururo",
    period: "2024 — 2025",
    description:
      "Developed responsive, accessible web interfaces using React and modern CSS frameworks. Collaborated with designers and backend teams to ship production features.",
    highlights: [
      "Built responsive UI components with React",
      "Improved page load performance by 40%",
      "Implemented accessible design patterns",
    ],
    type: "internship",
  },
  {
    title: "Freelance Full Stack Developer",
    company: "Self-Employed",
    period: "2023 — Present",
    description:
      "Designed and developed custom web applications for clients, from concept to deployment. Focused on clean code, modern UI, and AI integration.",
    highlights: [
      "Delivered 5+ client projects",
      "Full-stack MERN applications",
      "Client satisfaction focused delivery",
    ],
    type: "freelance",
  },
];

export const TESTIMONIALS_DATA = [
  {
    quote:
      "Raj has an exceptional eye for design and a deep understanding of modern web technologies. His AI-first approach sets him apart.",
    name: "Mentor",
    role: "Senior Developer",
    avatar: "M",
  },
  {
    quote:
      "Working with Raj was a pleasure. He delivered a polished product ahead of schedule and brought creative AI solutions we hadn't considered.",
    name: "Client",
    role: "Startup Founder",
    avatar: "C",
  },
];

export const STATS_DATA = [
  { value: "10+", label: "Projects Completed" },
  { value: "5+", label: "AI Tools Mastered" },
  { value: "2+", label: "Years of Experience" },
  { value: "15+", label: "Technologies Used" },
];
