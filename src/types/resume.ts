export interface PersonalInfo {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  location: string;
  website?: string;
  linkedin?: string;
  github?: string;
  summary: string;
}

export interface WorkExperience {
  id: string;
  company: string;
  position: string;
  location: string;
  startDate: string;
  endDate?: string;
  current: boolean;
  description: string;
  achievements: string[];
  technologies: string[];
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  location: string;
  startDate: string;
  endDate?: string;
  current: boolean;
  gpa?: string;
  relevantCoursework?: string[];
}

export interface Skill {
  id: string;
  name: string;
  category: 'technical' | 'soft' | 'language' | 'certification';
  level: 'beginner' | 'intermediate' | 'advanced' | 'expert';
}

export interface Project {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  startDate: string;
  endDate?: string;
  current: boolean;
  url?: string;
  githubUrl?: string;
  achievements: string[];
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  issueDate: string;
  expiryDate?: string;
  credentialId?: string;
  url?: string;
}

export interface ResumePreferences {
  style: 'modern' | 'classic' | 'creative' | 'minimal';
  tone: 'professional' | 'casual' | 'technical';
  targetRoles: string[];
  includePhoto: boolean;
  colorScheme: 'blue' | 'green' | 'purple' | 'red' | 'gray';
}

export interface ResumeData {
  personalInfo: PersonalInfo;
  workExperience: WorkExperience[];
  education: Education[];
  skills: Skill[];
  projects: Project[];
  certifications: Certification[];
  preferences: ResumePreferences;
}

export interface ResumeTemplate {
  id: string;
  name: string;
  description: string;
  preview: string;
  style: ResumePreferences['style'];
}

export interface JobPosting {
  id: string;
  title: string;
  company: string;
  location: string;
  description: string;
  requirements: string[];
  benefits: string[];
  applyUrl: string;
  postedDate: string;
  salary?: string;
  employmentType: 'full-time' | 'part-time' | 'contract' | 'internship';
}

export interface TailoredResume {
  originalResume: ResumeData;
  jobPosting: JobPosting;
  modifications: {
    summary: string;
    workExperience: WorkExperience[];
    skills: Skill[];
    projects: Project[];
  };
  matchingScore: number;
  suggestions: string[];
}
