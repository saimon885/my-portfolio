import { Project, Skill } from "./types";

export const BIO = {
  name: "Saimon Hossain",
  role: "MERN Stack Developer",
  tagline: "Building scalable, secure, and user-centric web applications",
  description:
    "MERN Stack developer building secure, scalable web apps with React, Node.js, Express, MongoDB, and Next.js, focused on clean, maintainable code and user-centered experiences.",

  email: "saimonhossan34567@gmail.com",
  github: "https://github.com/saimon885",
  linkedin: "https://www.linkedin.com/in/saimon-hossan/",
  location: "Chandpur, Bangladesh",
  resumeDriveFileId: "1h9P32eEthErge7ewB1-1Fojq5wJg4kq0",
  cvDriveFileId: "1qmYHQhPi7w004vfBD9WQTKmQh4s3bD4Y",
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
    name: "Firebase",
    icon: "https://www.vectorlogo.zone/logos/firebase/firebase-icon.svg",
  },
];

export const SKILLS: Skill[] = [
  {
    name: "Tailwind CSS",
    tier: "advanced",
    icon: "https://www.vectorlogo.zone/logos/tailwindcss/tailwindcss-icon.svg",
  },
  {
    name: "Javascript",
    tier: "advanced",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
  },
  {
    name: "TypeScript",
    tier: "intermediate",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
  },
  {
    name: "React",
    tier: "advanced",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  },
  {
    name: "Next.js",
    tier: "advanced",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
  },

  {
    name: "Node.js",
    tier: "advanced",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
  },
  {
    name: "Express.js",
    tier: "advanced",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg",
  },
  {
    name: "REST API",
    tier: "advanced",
    icon: "https://img.icons8.com/?size=64&id=55497&format=png",
  },
  {
    name: "MongoDB",
    tier: "advanced",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
  },

  {
    name: "PostgreSQL",
    tier: "intermediate",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
  },
  {
    name: "Prisma",
    tier: "intermediate",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/prisma/prisma-original.svg",
  },
  {
    name: "Postman",
    tier: "intermediate",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg",
  },
  {
    name: "Firebase",
    tier: "intermediate",
    icon: "https://www.vectorlogo.zone/logos/firebase/firebase-icon.svg",
  },
];

export const PROJECTS: Project[] = [
  {
    id: "1",
    title: "Blood Donnet",
    description:
      "BloodHive is a comprehensive blood donation system designed to manage donors, volunteers, and admin activities efficiently. The system ensures proper role-based access and smooth handling of blood requests and donations.",
    tech: [
      "Tailwind.css",
      "React.js",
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
    id: "2",
    title: "Pet Bond",
    description:
      "PetBond is a modern full-stack pet marketplace platform where users can explore, buy, and sell pets and pet-related products. The platform is designed to create a meaningful connection between pets and humans while providing a seamless and user-friendly experience.",
    tech: [
      "Tailwind.css",
      "React.js",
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
    id: "3",
    title: "Home Care",
    description:
      "Home Care (Care.IO) is a reliable web application designed to provide trusted care services for children, elderly individuals, and those needing special medical attention at home. The platform bridges the gap between professional caregivers and families, ensuring a secure, easy-to-use, and accessible booking experience.",
    tech: ["Tailwind", "Next.js", "NextAuth", "MongoDB", "Vercel"],
    image:
      "https://camo.githubusercontent.com/89531cd548a87a4f318d3363b2d2b3185cc278979fd26dba982ee6cac085054c/68747470733a2f2f692e6962622e636f2e636f6d2f516a4d4c4d5235502f696d6167652e706e67",
    github: "https://github.com/saimon885/Health-Care.git",
    demo: "https://care-app-phi.vercel.app/",
    featured: true,
  },
];
