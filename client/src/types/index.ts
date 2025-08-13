export interface JobFilters {
  location?: string;
  experienceLevel?: string;
  search?: string;
  page?: number;
  limit?: number;
}

export interface ResumeData {
  personalInfo: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    summary: string;
  };
  experience: {
    title: string;
    company: string;
    startDate: string;
    endDate: string;
    description: string;
  }[];
  education: {
    degree: string;
    field: string;
    school: string;
    graduationYear: string;
    gpa?: string;
  }[];
  skills: string[];
}

export interface ContactFormData {
  name: string;
  email: string;
  company?: string;
  subject?: string;
  message: string;
}

export interface PricingToggle {
  isYearly: boolean;
}
