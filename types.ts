
export interface Project {
  id: string;
  title: string;
  description: string;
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
  tier: "advanced" | "intermediate";
}
