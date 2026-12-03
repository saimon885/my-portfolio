import { Project, Skill, EducationItem, ServiceItem } from "./types";

export const BIO = {
  name: "Saimon Hossain",
  role: "Full Stack Developer",
  status: "Open to Full-Time Roles & Freelance",
  tagline: "Building scalable, secure, and user-centric web applications",
  description:
    "Full Stack Developer building secure, scalable web applications with React, Next.js, Node.js, Express, MongoDB, and PostgreSQL — focused on clean architecture, maintainable code, and user-centered experiences.",
  aboutStory:
    "I am an enthusiastic Full Stack Developer based in Chandpur, Bangladesh. I specialize in architecting modern web applications that bridge intuitive frontend user experiences with robust, scalable backends. With extensive hands-on experience in the MERN stack and Next.js ecosystem, I design role-based dashboards, secure JWT authentication flows, RESTful APIs, and efficient database schemas with MongoDB and PostgreSQL. I care deeply about clean code, performance, accessibility, and shipping reliable products from concept to production.",
  email: "saimonhossan34567@gmail.com",
  whatsapp: "+8801992644935",
  whatsappUrl: "https://wa.me/8801992644935",
  github: "https://github.com/saimon885",
  linkedin: "https://www.linkedin.com/in/saimon-hossan/",
  facebook: "https://www.facebook.com/saimon547674",
  location: "Chandpur, Bangladesh",
  resumeDriveFileId: "1h9P32eEthErge7ewB1-1Fojq5wJg4kq0",
  cvDriveFileId: "1qmYHQhPi7w004vfBD9WQTKmQh4s3bD4Y",
  stats: {
    experience: "2+ Years",
    projects: "15+",
    technologies: "14+",
    dedication: "100%",
  },
};

export const RESUME_PREVIEW_URL = `https://drive.google.com/file/d/${BIO.resumeDriveFileId}/preview`;
export const RESUME_DOWNLOAD_URL = `https://drive.google.com/uc?export=download&id=${BIO.resumeDriveFileId}`;

export const CV_VIEW_URL = `https://drive.google.com/file/d/${BIO.cvDriveFileId}/view`;
export const CV_DOWNLOAD_URL = `https://drive.google.com/uc?export=download&id=${BIO.cvDriveFileId}`;

export type HeroTech = {
  name: string;
  icon: string;
};

/** Left column — frontend stack */
export const HERO_TECH_LEFT: HeroTech[] = [
  {
    name: "Tailwind CSS",
    icon: "https://www.vectorlogo.zone/logos/tailwindcss/tailwindcss-icon.svg",
  },
  {
    name: "Javascript",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
  },
  {
    name: "TypeScript",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
  },
  {
    name: "React",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  },
  {
    name: "Next.js",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
  },
];

/** Right column — backend stack */
export const HERO_TECH_RIGHT: HeroTech[] = [
  {
    name: "Node.js",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
  },
  {
    name: "Express.js",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
  },
  {
    name: "MongoDB",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
  },
  {
    name: "PostgreSQL",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
  },
  {
    name: "Prisma",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/prisma/prisma-original.svg",
  },
];

export const SKILLS: Skill[] = [
  // Frontend
  {
    name: "React",
    category: "frontend",
    tier: "advanced",
    level: 92,
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  },
  {
    name: "Next.js",
    category: "frontend",
    tier: "advanced",
    level: 90,
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
  },
  {
    name: "TypeScript",
    category: "frontend",
    tier: "intermediate",
    level: 82,
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
  },
  {
    name: "JavaScript (ES6+)",
    category: "frontend",
    tier: "advanced",
    level: 94,
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
  },
  {
    name: "Tailwind CSS",
    category: "frontend",
    tier: "advanced",
    level: 95,
    icon: "https://www.vectorlogo.zone/logos/tailwindcss/tailwindcss-icon.svg",
  },
  {
    name: "HTML5 & CSS3",
    category: "frontend",
    tier: "advanced",
    level: 96,
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
  },

  // Backend
  {
    name: "Node.js",
    category: "backend",
    tier: "advanced",
    level: 88,
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
  },
  {
    name: "Express.js",
    category: "backend",
    tier: "advanced",
    level: 90,
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
  },
  {
    name: "REST API",
    category: "backend",
    tier: "advanced",
    level: 92,
    icon: "https://img.icons8.com/?size=64&id=55497&format=png",
  },
  {
    name: "JWT & Auth",
    category: "backend",
    tier: "advanced",
    level: 88,
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/json/json-original.svg",
  },

  // Database
  {
    name: "MongoDB",
    category: "database",
    tier: "advanced",
    level: 90,
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
  },
  {
    name: "PostgreSQL",
    category: "database",
    tier: "intermediate",
    level: 80,
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
  },
  {
    name: "Prisma ORM",
    category: "database",
    tier: "intermediate",
    level: 82,
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/prisma/prisma-original.svg",
  },

  // Tools & DevOps
  {
    name: "Docker",
    category: "tools",
    tier: "intermediate",
    level: 82,
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
  },
  {
    name: "Redis",
    category: "database",
    tier: "intermediate",
    level: 80,
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg",
  },
  {
    name: "Git & GitHub",
    category: "tools",
    tier: "advanced",
    level: 92,
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
  },
  {
    name: "Postman",
    category: "tools",
    tier: "intermediate",
    level: 86,
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg",
  },
  {
    name: "Firebase",
    category: "tools",
    tier: "intermediate",
    level: 84,
    icon: "https://www.vectorlogo.zone/logos/firebase/firebase-icon.svg",
  },
  {
    name: "Vercel & Netlify",
    category: "tools",
    tier: "advanced",
    level: 92,
    icon: "https://www.vectorlogo.zone/logos/vercel/vercel-icon.svg",
  },

  // AI & LLM Engineering
  {
    name: "AI",
    category: "ai",
    tier: "intermediate",
    level: 84,
    icon: "svg:ai",
  },
  {
    name: "RAG",
    category: "ai",
    tier: "intermediate",
    level: 82,
    icon: "svg:rag",
  },
  {
    name: "LangChain",
    category: "ai",
    tier: "intermediate",
    level: 82,
    icon: "svg:langchain",
  },
];

export const EDUCATION_LIST: EducationItem[] = [
  {
    title: "Diploma in Computer Science & Technology",
    label: "Chandpur Polytechnic Institute",
    status: "Ongoing",
    meta: "Diploma in Engineering (4-Year)",
    description:
      "Deepening core theoretical and applied knowledge in computer science, software engineering principles, algorithms, data structures, and database management systems.",
    highlights: [
      "Data Structures, Algorithms & Object-Oriented Programming",
      "Relational Database Management Systems & SQL",
      "Operating Systems & Computer Networking fundamentals",
    ],
    icon: "graduation",
  },
  {
    title: "Full Stack Web Development",
    label: "Programming Hero",
    status: "Certified",
    meta: "2021 — Present",
    description:
      "Completed intensive practical training in modern full stack development — mastering React, Next.js, Node.js, Express, MongoDB, and PostgreSQL through hands-on production-ready projects.",
    highlights: [
      "Built multiple full-stack capstone web applications",
      "Mastered REST APIs, JWT authentication, and database modeling",
      "Practiced agile workflows, git collaboration, and production deployment",
    ],
    icon: "briefcase",
  },
  {
    title: "Secondary School Certificate (SSC)",
    label: "Science Background",
    status: "Completed",
    meta: "SSC (Science)",
    description:
      "Built a solid foundation in mathematics, analytical problem-solving, and scientific reasoning that spearheaded my passion for software engineering.",
    highlights: [
      "Strong analytical foundation in mathematics & science",
      "Logical reasoning & problem-solving mindset",
    ],
    icon: "graduation",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    title: "Full Stack Web Development",
    description:
      "Developing end-to-end web applications with Next.js, React, Node.js, and modern databases. From initial concept and database design to deployment.",
    icon: "stack",
    skills: ["Next.js", "React.js", "Node.js", "Express.js"],
  },
  {
    title: "RESTful API & Backend Systems",
    description:
      "Architecting scalable, secure RESTful APIs with JWT authentication, role-based authorization, request validation, and database integration.",
    icon: "server",
    skills: ["Express.js", "JWT Auth", "Postman", "CORS/Security"],
  },
  {
    title: "Database Architecture & ORM",
    description:
      "Designing clean relational and NoSQL schemas using MongoDB with Mongoose and PostgreSQL with Prisma ORM for high performance.",
    icon: "database",
    skills: ["MongoDB", "PostgreSQL", "Prisma", "Mongoose"],
  },
  {
    title: "Modern Responsive UI/UX",
    description:
      "Crafting pixel-perfect, accessible, mobile-first interfaces using Tailwind CSS and React with smooth animations and dark/light themes.",
    icon: "layout",
    skills: ["Tailwind CSS", "TypeScript", "Responsive Design", "AOS"],
  },
];

export const PROJECTS: Project[] = [
  {
    id: "1",
    title: "RentNest",
    category: "fullstack",
    description:
      "RentNest is a full-stack rental marketplace platform that connects property owners with tenants through a modern and user-friendly experience. The platform includes property search, advanced filtering, booking management, pagination, authentication, role-based access control, dashboards, and secure payment integration.",
    features: [
      "Role-based access control (Admin, Landlord, Tenant)",
      "Property search with price, category & amenity filters",
      "Interactive landlord & tenant management dashboards",
      "Secure booking flow and payment gateway integration",
      "Optimized PostgreSQL schema powered by Prisma ORM",
    ],
    tech: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Prisma",
    ],
    image: "https://i.ibb.co.com/Kp1tPG3v/Screenshot-2026-08-25-131740.png",
    github: "https://github.com/saimon885/RentNest-Frontend-.git",
    backend: "https://github.com/saimon885/RentNest-Backend_B7A4.git",
    demo: "https://rent-nest-client-nu.vercel.app/",
    featured: true,
  },
  {
    id: "2",
    title: "Blood Donnet",
    category: "fullstack",
    description:
      "Blood Donnet (BloodHive) is a comprehensive blood donation system designed to manage donors, volunteers, and emergency donation requests efficiently. The platform ensures seamless coordination between donors and recipients with real-time request tracking and donor verification.",
    features: [
      "Emergency blood donation request posting & instant matching",
      "Role-based dashboard for donors, volunteers, and administrators",
      "Donor directory filtered by blood group and location",
      "Secure user authentication with Firebase & custom JWT",
      "Status updates for completed and pending blood donations",
    ],
    tech: [
      "React.js",
      "Tailwind.css",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Firebase",
    ],
    image: "https://i.ibb.co.com/0VqCdPP8/Screenshot-2026-03-31-122840.png",
    github: "https://github.com/saimon885/Blood-Donnet.git",
    backend: "https://github.com/saimon885/BLoodDonnetServer.git",
    demo: "https://blood-donnet.netlify.app/",
    featured: true,
  },
  {
    id: "3",
    title: "Pet Bond",
    category: "fullstack",
    description:
      "PetBond is a modern full-stack pet marketplace and adoption platform where users can explore, adopt, buy, and sell pets and pet-related products safely. Designed to create a seamless connection between pets and caring owners.",
    features: [
      "Pet adoption and sale listings with pet health details",
      "User-managed pet listings with real-time status updates",
      "Integrated product marketplace for pet foods and accessories",
      "Firebase authentication with role authorization",
      "Responsive design with smooth image preview gallery",
    ],
    tech: [
      "React.js",
      "Tailwind.css",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Firebase",
    ],
    image: "https://i.ibb.co.com/Df63Q58B/Screenshot-2026-02-09-212828.png",
    github: "https://github.com/saimon885/PawMart-Client-Side.git",
    backend: "https://github.com/saimon885/PawMart-Server-Side-A-10.git",
    demo: "https://petbond-project.netlify.app/",
    featured: true,
  },
  {
    id: "4",
    title: "Home Care",
    category: "fullstack",
    description:
      "Home Care (Care.IO) is a reliable web application designed to provide trusted care services for children, elderly individuals, and those needing special medical attention at home. The platform bridges the gap between professional caregivers and families.",
    features: [
      "Caregiver discovery and personalized booking appointments",
      "NextAuth authentication with user role verification",
      "Detailed caregiver profiles with qualifications and ratings",
      "Patient care requirements submission and tracking",
      "Clean, modern UI designed with Next.js and Tailwind CSS",
    ],
    tech: ["Next.js", "Tailwind CSS", "NextAuth", "MongoDB", "Vercel"],
    image:
      "https://camo.githubusercontent.com/89531cd548a87a4f318d3363b2d2b3185cc278979fd26dba982ee6cac085054c/68747470733a2f2f692e6962622e636f2e636f6d2f516a4d4c4d5235502f696d6167652e706e67",
    github: "https://github.com/saimon885/Health-Care.git",
    demo: "https://care-app-phi.vercel.app/",
    featured: true,
  },
  {
    id: "5",
    title: "Hero Apps",
    category: "frontend",
    description:
      "Hero Apps is an interactive application showcase built with React and Tailwind CSS. The project focuses on presenting diverse web tools and applications with smooth animations, intuitive card categorization, and clean layouts.",
    features: [
      "Modular app showcase with categorized views",
      "Fast client-side search and tag-based filtering",
      "Interactive cards with live demo links and tech badges",
      "Fully responsive layout across mobile, tablet, and desktop",
    ],
    tech: ["React.js", "Tailwind CSS", "Vite"],
    image: "https://i.ibb.co.com/XZvFYYrZ/Screenshot-2026-08-25-131535.png",
    github: "https://github.com/saimon885/Hero-Apps-A-8.git",
    demo: "https://moonlit-hummingbird-b1410b.netlify.app/",
    featured: false,
  },
  {
    id: "6",
    title: "Dream BPL",
    category: "frontend",
    description:
      "Dream BPL is a responsive cricket-themed squad selection application built with React and Tailwind CSS. Users can draft and balance their 11-player squad within a budget limit, managing coins and player roles dynamically.",
    features: [
      "Dynamic coin economy with real-time deduction & claims",
      "Squad player limits based on player categories (Bowler, Batsman, etc.)",
      "Selected player management with instant delete and swap",
      "Engaging sports UI with toast notifications for actions",
    ],
    tech: ["React.js", "Tailwind CSS", "Vite"],
    image: "https://i.ibb.co.com/Y4JrWB78/Screenshot-2026-08-25-131432.png",
    github: "https://github.com/saimon885/Dream-BPL.git",
    demo: "https://mellifluous-buttercream-d0e97b.netlify.app/",
    featured: false,
  },
];
