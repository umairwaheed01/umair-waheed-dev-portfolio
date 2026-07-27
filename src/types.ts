export interface Skill {
  id: string;
  name: string;
  category: 'mobile' | 'backend' | 'iot' | 'tools';
  proficiency: number; // 0-100
  yearsOfExperience: string;
  description: string;
  iconName: string;
  featured?: boolean;
}

export interface Service {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  icon: string;
  deliverables: string[];
  popular?: boolean;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  department?: string;
  period: string;
  location: string;
  type: string;
  description: string[];
  keyAchievements: string[];
  technologies: string[];
  logoText: string;
  current?: boolean;
}

export interface CaseStudy {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  coverImage: string;
  tags: string[];
  problem: string;
  solution: string;
  architecture: string;
  keyFeatures: string[];
  technicalChallenges: string[];
  results: {
    label: string;
    value: string;
  }[];
  githubUrl?: string;
  demoUrl?: string;
  interactiveType?: 'iot' | 'ai' | 'ecommerce' | 'generic';
}

export interface Education {
  degree: string;
  institution: string;
  location: string;
  period: string;
  distinction?: string;
  coursework: string[];
}

export interface Certification {
  title: string;
  issuer: string;
  year: string;
  description: string;
  verifyUrl?: string;
}

export interface ProfileInfo {
  name: string;
  headline: string;
  roles: string[];
  location: string;
  email: string;
  phone: string;
  whatsapp: string;
  linkedin: string;
  github: string;
  bio: string;
  aboutText: string;
  profileImage: string;
  resumePdfUrl: string;
  stats: {
    label: string;
    value: string;
    subtext: string;
  }[];
}
