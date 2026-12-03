export interface Project {
  id: string;
  title: string;
  category?: "fullstack" | "frontend";
  description: string;
  features?: string[];
  tech: string[];
  image: string;
  github?: string;
  backend?: string;
  demo?: string;
  featured?: boolean;
}

export interface Skill {
  name: string;
  icon: string;
  category: "frontend" | "backend" | "database" | "tools" | "ai";
  tier: "advanced" | "intermediate" | "proficient";
  level?: number;
}

export interface EducationItem {
  title: string;
  label: string;
  status: string;
  meta: string;
  description: string;
  highlights?: string[];
  icon: "university" | "graduation" | "briefcase";
}

export interface ServiceItem {
  title: string;
  description: string;
  icon: string;
  skills: string[];
}
