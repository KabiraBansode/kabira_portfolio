
export interface Project {
  title: string;
  description: string;
  tags: string[];
  features: string[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  highlights: string[];
  models?: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  score: string;
  location: string;
}
