import {
  users,
  jobs,
  resumes,
  products,
  pricingPlans,
  faqs,
  contactMessages,
  contentPages,
  type User,
  type UpsertUser,
  type Job,
  type InsertJob,
  type Resume,
  type InsertResume,
  type Product,
  type PricingPlan,
  type FAQ,
  type ContactMessage,
  type InsertContactMessage,
  type ContentPage,
} from "@shared/schema";
import { randomUUID } from "crypto";

// Interface for storage operations
export interface IStorage {
  // User operations - mandatory for Replit Auth
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;

  // Job operations
  getJobs(filters?: { location?: string; experienceLevel?: string; search?: string; page?: number; limit?: number }): Promise<{ jobs: Job[]; total: number }>;
  getJobById(id: number): Promise<Job | undefined>;
  createJob(job: InsertJob): Promise<Job>;

  // Resume operations
  createResume(resume: InsertResume): Promise<Resume>;
  getResumeBySeekerId(seekerId: string): Promise<Resume | undefined>;

  // Product operations
  getProducts(): Promise<Product[]>;

  // Pricing operations
  getPricingPlans(): Promise<PricingPlan[]>;

  // FAQ operations
  getFAQs(): Promise<FAQ[]>;

  // Contact operations
  createContactMessage(message: InsertContactMessage): Promise<ContactMessage>;

  // Content operations
  getContentBySlug(slug: string): Promise<ContentPage | undefined>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User> = new Map();
  private jobs: Map<number, Job> = new Map();
  private resumes: Map<number, Resume> = new Map();
  private products: Map<number, Product> = new Map();
  private pricingPlans: Map<number, PricingPlan> = new Map();
  private faqs: Map<number, FAQ> = new Map();
  private contactMessages: Map<number, ContactMessage> = new Map();
  private contentPages: Map<string, ContentPage> = new Map();
  private nextJobId = 1;
  private nextResumeId = 1;
  private nextContactId = 1;

  constructor() {
    this.seedData();
  }

  // User operations - mandatory for Replit Auth
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const existingUser = this.users.get(userData.id || '');
    if (existingUser) {
      const updatedUser: User = {
        ...existingUser,
        ...userData,
        updatedAt: new Date(),
      };
      this.users.set(updatedUser.id, updatedUser);
      return updatedUser;
    } else {
      const newUser: User = {
        id: userData.id || randomUUID(),
        email: userData.email || null,
        firstName: userData.firstName || null,
        lastName: userData.lastName || null,
        profileImageUrl: userData.profileImageUrl || null,
        role: userData.role || 'job_seeker',
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      this.users.set(newUser.id, newUser);
      return newUser;
    }
  }

  // Job operations
  async getJobs(filters?: { location?: string; experienceLevel?: string; search?: string; page?: number; limit?: number }): Promise<{ jobs: Job[]; total: number }> {
    let jobList = Array.from(this.jobs.values()).filter(job => job.status === 'approved');

    // Apply filters
    if (filters?.location) {
      jobList = jobList.filter(job => job.location.toLowerCase().includes(filters.location!.toLowerCase()));
    }
    if (filters?.experienceLevel) {
      jobList = jobList.filter(job => job.experienceLevel.toLowerCase() === filters.experienceLevel!.toLowerCase());
    }
    if (filters?.search) {
      const searchTerm = filters.search.toLowerCase();
      jobList = jobList.filter(job => 
        job.title.toLowerCase().includes(searchTerm) ||
        job.company.toLowerCase().includes(searchTerm) ||
        job.description.toLowerCase().includes(searchTerm)
      );
    }

    const total = jobList.length;
    
    // Apply pagination
    const page = filters?.page || 1;
    const limit = filters?.limit || 10;
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    
    jobList = jobList.slice(startIndex, endIndex);

    return { jobs: jobList, total };
  }

  async getJobById(id: number): Promise<Job | undefined> {
    return this.jobs.get(id);
  }

  async createJob(jobData: InsertJob): Promise<Job> {
    const job: Job = {
      id: this.nextJobId++,
      ...jobData,
      postedDate: new Date(),
      createdAt: new Date(),
    };
    this.jobs.set(job.id, job);
    return job;
  }

  // Resume operations
  async createResume(resumeData: InsertResume): Promise<Resume> {
    const resume: Resume = {
      id: this.nextResumeId++,
      ...resumeData,
      createdAt: new Date(),
    };
    this.resumes.set(resume.id, resume);
    return resume;
  }

  async getResumeBySeekerId(seekerId: string): Promise<Resume | undefined> {
    return Array.from(this.resumes.values()).find(resume => resume.seekerId === seekerId);
  }

  // Product operations
  async getProducts(): Promise<Product[]> {
    return Array.from(this.products.values());
  }

  // Pricing operations
  async getPricingPlans(): Promise<PricingPlan[]> {
    return Array.from(this.pricingPlans.values());
  }

  // FAQ operations
  async getFAQs(): Promise<FAQ[]> {
    return Array.from(this.faqs.values()).sort((a, b) => (a.order || 0) - (b.order || 0));
  }

  // Contact operations
  async createContactMessage(messageData: InsertContactMessage): Promise<ContactMessage> {
    const message: ContactMessage = {
      id: this.nextContactId++,
      ...messageData,
      createdAt: new Date(),
    };
    this.contactMessages.set(message.id, message);
    return message;
  }

  // Content operations
  async getContentBySlug(slug: string): Promise<ContentPage | undefined> {
    return this.contentPages.get(slug);
  }

  // Seed initial data
  private seedData() {
    // Seed jobs
    const sampleJobs: Omit<Job, 'id'>[] = [
      {
        title: "Senior Frontend Developer",
        company: "TechCorp Inc.",
        location: "San Francisco, CA",
        experienceLevel: "senior",
        compatibilityScore: 95,
        description: "Join our innovative team to build next-generation web applications using React, TypeScript, and modern development practices. You'll work on cutting-edge projects that impact millions of users worldwide.",
        salary: "$120K - $160K",
        status: "approved",
        postedDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
        createdAt: new Date(),
      },
      {
        title: "Product Manager",
        company: "InnovateLabs",
        location: "Remote",
        experienceLevel: "mid",
        compatibilityScore: 88,
        description: "Lead product strategy and development for our cutting-edge SaaS platform, working closely with engineering and design teams to deliver exceptional user experiences.",
        salary: "$100K - $130K",
        status: "approved",
        postedDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
        createdAt: new Date(),
      },
      {
        title: "Data Scientist",
        company: "DataDriven Analytics",
        location: "New York, NY",
        experienceLevel: "senior",
        compatibilityScore: 92,
        description: "Apply machine learning and statistical analysis to solve complex business problems using Python, R, and cloud platforms. Join our team of data experts.",
        salary: "$130K - $180K",
        status: "approved",
        postedDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
        createdAt: new Date(),
      },
    ];

    sampleJobs.forEach((job, index) => {
      this.jobs.set(index + 1, { ...job, id: index + 1 });
      this.nextJobId = index + 2;
    });

    // Seed products
    const sampleProducts: Product[] = [
      {
        id: 1,
        name: "Premium Analytics Dashboard",
        description: "Advanced recruitment analytics with real-time insights, custom reports, and predictive hiring metrics.",
        price: "$299/mo",
        imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        createdAt: new Date(),
      },
      {
        id: 2,
        name: "AI Interview Assistant",
        description: "Intelligent interview scheduling and candidate assessment tools powered by machine learning algorithms.",
        price: "$199/mo",
        imageUrl: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        createdAt: new Date(),
      },
      {
        id: 3,
        name: "Resume Parser Pro",
        description: "Advanced resume parsing engine that extracts structured data from resumes with 99% accuracy.",
        price: "$149/mo",
        imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        createdAt: new Date(),
      },
    ];

    sampleProducts.forEach(product => {
      this.products.set(product.id, product);
    });

    // Seed pricing plans
    const samplePlans: PricingPlan[] = [
      {
        id: 1,
        name: "Basic",
        monthlyPrice: "49",
        yearlyPrice: "39",
        features: ["Up to 50 job postings", "Basic resume parsing", "Email support", "Standard reporting"],
        popular: "false",
        createdAt: new Date(),
      },
      {
        id: 2,
        name: "Pro",
        monthlyPrice: "149",
        yearlyPrice: "119",
        features: ["Unlimited job postings", "Advanced resume parsing", "Priority support", "Advanced analytics", "AI-powered matching", "Basic API access"],
        popular: "true",
        createdAt: new Date(),
      },
      {
        id: 3,
        name: "Custom",
        monthlyPrice: "0",
        yearlyPrice: "0",
        features: ["Everything in Pro", "Dedicated account manager", "Custom integrations", "Full API access", "White-label options", "SLA guarantee"],
        popular: "false",
        createdAt: new Date(),
      },
    ];

    samplePlans.forEach(plan => {
      this.pricingPlans.set(plan.id, plan);
    });

    // Seed FAQs
    const sampleFAQs: FAQ[] = [
      {
        id: 1,
        question: "How does MOAQA's AI matching work?",
        answer: "Our AI matching system analyzes job requirements, candidate profiles, skills, experience, and preferences to create compatibility scores. The algorithm considers factors like technical skills, soft skills, location preferences, salary expectations, and career goals to provide accurate matches.",
        order: 1,
        createdAt: new Date(),
      },
      {
        id: 2,
        question: "What pricing plans do you offer?",
        answer: "We offer three main plans: Basic ($49/month), Pro ($149/month), and Custom (enterprise pricing). Each plan includes different features and limits. You can also save 20% by choosing yearly billing. Contact our sales team for custom enterprise solutions.",
        order: 2,
        createdAt: new Date(),
      },
      {
        id: 3,
        question: "Is my data secure with MOAQA?",
        answer: "Yes, we take data security very seriously. We use enterprise-grade encryption, secure data centers, regular security audits, and comply with GDPR and other privacy regulations. Your data is protected both in transit and at rest.",
        order: 3,
        createdAt: new Date(),
      },
    ];

    sampleFAQs.forEach(faq => {
      this.faqs.set(faq.id, faq);
    });

    // Seed content pages
    const sampleContent: ContentPage[] = [
      {
        id: 1,
        slug: "privacy-policy",
        title: "Privacy Policy",
        content: `<h2>1. Information We Collect</h2>
        <p>We collect information you provide directly to us, such as when you create an account, fill out a form, or contact us.</p>
        
        <h2>2. How We Use Your Information</h2>
        <p>We use the information we collect to provide, maintain, and improve our services.</p>
        
        <h2>3. Information Sharing</h2>
        <p>We do not sell, trade, or otherwise transfer your personal information to third parties without your consent.</p>`,
        updatedAt: new Date(),
      },
      {
        id: 2,
        slug: "terms",
        title: "Terms of Use",
        content: `<h2>1. Acceptance of Terms</h2>
        <p>By accessing and using MOAQA's services, you accept and agree to be bound by the terms and provision of this agreement.</p>
        
        <h2>2. Service Description</h2>
        <p>MOAQA provides recruitment and talent management solutions including but not limited to applicant tracking, resume building, and job matching services.</p>`,
        updatedAt: new Date(),
      },
    ];

    sampleContent.forEach(content => {
      this.contentPages.set(content.slug, content);
    });
  }
}

export const storage = new MemStorage();
