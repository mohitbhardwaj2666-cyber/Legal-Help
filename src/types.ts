export interface FileAttachment {
  id: string;
  name: string;
  size: number;
  type: string;
  base64?: string;
  uploadedAt: string;
}

export interface PracticeArea {
  id: string;
  title: string;
  shortTitle?: string;
  category: 'Litigation' | 'Drafting & Corporate' | 'Tribunals & Specialized' | 'Family & Civil';
  description: string;
  badge?: string;
  iconName: string;
  statutoryReference: string;
  details: string[];
  process: string[];
  keyDocuments: string[];
  faqs?: { question: string; answer: string }[];
  keywords: string[];
}

export interface Booking {
  id: string;
  user_id?: string;
  service: string;
  date: string;
  time: string;
  name: string;
  email?: string;
  phone: string;
  mode: 'video' | 'in-person';
  status: 'Confirmed' | 'Completed' | 'Under Review';
  payment_status: 'Paid' | 'Pending';
  fee: number;
  transaction_id?: string;
  problem_brief?: string;
  attachments?: FileAttachment[];
  created_at: string;
}

export interface ContactMessage {
  id: string;
  user_id?: string;
  name: string;
  email: string;
  phone: string;
  matterCategory: string;
  message: string;
  attachments?: FileAttachment[];
  created_at: string;
}

export interface ClientUser {
  id: string;
  email: string;
  full_name: string;
  phone: string;
  created_at: string;
}

export interface BlogPost {
  id: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  excerpt: string;
  content: string[];
  tags: string[];
  sources?: { label: string; url: string }[];
}

export interface CaseStudy {
  id: number;
  category: string;
  title: string;
  forum: string;
  statute: string;
  challenge: string;
  approach: string;
  resolution: string;
  iconName: string;
}

export type Page = 'home' | 'about' | 'services' | 'contact' | 'booking' | 'dashboard' | 'blog' | 'case-studies' | 'terms' | 'privacy';
