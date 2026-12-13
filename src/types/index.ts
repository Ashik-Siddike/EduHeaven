export type CourseLevel = 'Beginner' | 'Intermediate' | 'Advanced' | 'Level 7 Postgraduate';
export type CourseCategory = 'Technology & Cloud' | 'Cyber Security' | 'Executive Leadership' | 'FinTech & AI';
export type CourseFormat = 'Self-Paced' | 'Live Cohort' | 'Blended Executive';

export interface Lesson {
  id: string;
  title: string;
  durationMinutes: number;
  type: 'video' | 'article' | 'quiz' | 'assignment' | 'interactive-lab';
  isPreview?: boolean;
  videoUrl?: string;
  videoDurationSeconds?: number;
  completed?: boolean;
  notes?: string;
}

export interface Module {
  id: string;
  title: string;
  order: number;
  lessons: Lesson[];
}

export interface Instructor {
  id: string;
  slug: string;
  name: string;
  title: string;
  credentials: string; // e.g. "PhD, CISSP, AWS Certified Solutions Architect Fellow"
  institution: string; // e.g. "Imperial College London / Former AWS Principal Architect"
  bio: string;
  avatarUrl: string;
  rating: number;
  reviewsCount: number;
  alumniCount: number;
  coursesCount: number;
  officeLocation: string;
  linkedInUrl?: string;
  githubUrl?: string;
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: CourseCategory;
  level: CourseLevel;
  format: CourseFormat;
  durationWeeks: number;
  durationHours: number;
  price: number; // in GBP £
  salePrice?: number;
  pricePence: number;
  thumbnailUrl: string;
  rating: number;
  reviewsCount: number;
  enrolledCount: number;
  lastUpdated: string;
  ofqualAligned: boolean;
  qualificationCode?: string;
  instructor: Instructor;
  outcomes: string[];
  prerequisites: string[];
  skillsGained: string[];
  modules: Module[];
  faqs: { question: string; answer: string }[];
  featured?: boolean;
}

export interface CartItem {
  courseId: string;
  title: string;
  slug: string;
  price: number;
  thumbnailUrl: string;
  instructorName: string;
  category: string;
}

export interface Certificate {
  id: string;
  certificateNumber: string;
  learnerName: string;
  courseTitle: string;
  issueDate: string;
  completionScore: number;
  credentialUrl: string;
  cryptographicHash: string;
  qrCodeUrl: string;
  awardingBody: string;
  status: 'VERIFIED' | 'REVOKED';
  grade: 'Distinction' | 'Merit' | 'Pass' | 'Awarded with Distinction' | 'Awarded with Merit' | string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: {
    name: string;
    title: string;
    avatarUrl: string;
  };
  category: string;
  publishedAt: string;
  readTimeMinutes: number;
  featuredImageUrl: string;
  tags: string[];
}

export interface CorporatePlan {
  id: string;
  name: string;
  seatsMin: number;
  seatsMax: number;
  pricePerSeatMonth: number;
  features: string[];
  supportTier: string;
  recommended?: boolean;
}
