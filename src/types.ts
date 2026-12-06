export type WorkCategory =
  | 'سينما'
  | 'دراما تلفزيونية'
  | 'مسرح'
  | 'إذاعة'
  | 'دبلجة';

export interface ArtisticWork {
  id: string;
  title: string;
  year: number;
  type: WorkCategory;
  director: string;
  character: string;
  roleSummary: string;
  psychologicalAnalysis: string;
  synopsis: string;
  notableAward?: string;
  posterUrl?: string;
  featuredImage?: string;
  wikiAr?: string;
  wikiEn?: string;
  iconicQuote?: string;
  isIconic?: boolean;
}

export type AwardCategory = 'سينما' | 'دراما' | 'مسرح وأدب' | 'تكريم المسيرة';

export interface AwardItem {
  id: string;
  title: string;
  organization: string;
  year: number;
  category: AwardCategory;
  workTitle: string;
  location: string;
  details: string;
  trophyImage: string;
}

export type LiteraryGenre = 'شعر' | 'نص مسرحي' | 'قصص قصيرة' | 'مسرح';

export interface LiteraryWork {
  id: string;
  title: string;
  year: number;
  genre: LiteraryGenre;
  publisher: string;
  pages: number;
  synopsis: string;
  excerptTitle: string;
  excerptLines: string[];
  criticalNote: string;
  coverVariant: 'crimson' | 'gold' | 'obsidian' | 'slate';
  coverImage: string;
}

export interface ActingWorkshop {
  id: string;
  title: string;
  city: string;
  level: string;
  duration: string;
  schedule: string;
  startDate: string;
  totalSeats: number;
  availableSeats: number;
  summary: string;
  image?: string;
  prerequisites?: string[];
  syllabus: {
    title: string;
    detail: string;
  }[];
}

export interface WorkshopApplication {
  id: string;
  referenceCode: string;
  workshopId: string;
  workshopTitle: string;
  fullName: string;
  age: number;
  phone: string;
  governorate: string;
  experienceLevel: 'مبتدئ' | 'هواية ومسرح جامعي' | 'خبرة متوسطة' | 'محترف';
  motivation: string;
  portfolioLink: string;
  submittedAt: string;
}

export type TalentCategory = 'تمثيل' | 'كتابة سيناريو' | 'إخراج';

export interface TalentSubmissionReceipt {
  id: string;
  referenceCode: string;
  fullName: string;
  gender: 'ذكر' | 'أنثى';
  age: number;
  city: string;
  contact: string;
  category: TalentCategory;
  bio: string;
  auditionLink: string;
  attachmentName?: string;
  submittedAt: string;
}

export type InterviewRequestType =
  | 'لقاء تلفزيوني'
  | 'بودكاست'
  | 'حوار صحفي'
  | 'دعوة مهرجان أو ندوة'
  | 'عرض عمل فني';

export interface InterviewRequest {
  id: string;
  trackingNumber: string;
  requestType: InterviewRequestType;
  organization: string;
  contactPerson: string;
  email: string;
  phone: string;
  proposedDate: string;
  topics: string;
  submittedAt: string;
}
