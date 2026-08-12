export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  category: "AI/ML" | "Mobile" | "Full-Stack" | "Systems/DSA";
  githubUrl?: string | null;
  isPrivate?: boolean;
  featured: boolean;
  prominent?: boolean;
  features: string[];
  architecture?: string[];
  icon: string;
  accentColor: string;
}

export interface SkillCategory {
  title: string;
  skills: {
    name: string;
    level: "Expert" | "Advanced" | "Intermediate";
    highlight?: boolean;
    iconName?: string;
  }[];
}

export interface Achievement {
  id: string;
  title: string;
  organization: string;
  badge: string;
  description: string;
  highlights: string[];
  icon: string;
  isHackathon?: boolean;
}

export interface LeetCodeTopic {
  name: string;
  count: number;
  icon: string;
}

export interface ToolItem {
  name: string;
  category: "Languages" | "Frameworks" | "Databases" | "Developer Tools" | "AI & Cloud";
  description: string;
  proficiency: string;
  isFavorite?: boolean;
}

export interface JourneyMilestone {
  year: string;
  title: string;
  subtitle: string;
  description: string;
  type: "education" | "achievement" | "project" | "milestone";
}
