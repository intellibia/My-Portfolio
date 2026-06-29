export interface SkillCategory {
  category: string;
  items: string[];
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  highlights: string[];
}

export interface Project {
  name: string;
  description: string;
  stack: string[];
  details?: string[];
  visualType: 'audio' | 'maritime' | 'escrow' | 'document';
}

export interface ResumeData {
  fullName: string;
  title: string;
  summary: string;
  contact: {
    email: string;
    location: string;
    education: string;
    availability: string;
  };
  skills: { [key: string]: string[] };
  experience: Experience[];
  projects: Project[];
  expertise: string[];
  lookingFor: string;
}
