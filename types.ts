export enum Platform {
  XIAOHONGSHU = '小红书',
  DOUYIN = '抖音',
  BILIBILI = 'Bilibili',
  WECHAT = '微信公众号',
  INSTAGRAM = 'Instagram',
  TIKTOK = 'TikTok',
  WEIBO = '微博',
  OTHER = '其他平台'
}

export enum Category {
  BEAUTY = '美妆护肤',
  TECH = '数码科技',
  LIFESTYLE = '生活方式',
  FOOD = '美食探店',
  KNOWLEDGE = '知识科普',
  ENTERTAINMENT = '搞笑娱乐',
  FASHION = '时尚穿搭',
  OTHER = '其他'
}

export enum ToneMode {
  PROFESSIONAL = '专业客观',
  CONSTRUCTIVE = '建设性建议',
  ROAST = '毒舌吐槽',
  FAN = '粉丝视角'
}

export interface Review {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string | null;
  rating: number; // 1-5
  content: string;
  tags: string[]; // e.g. "干货多", "恰饭", "标题党"
  date: string;
  likes: number;
  isAiGenerated?: boolean;
}

export interface AccountListing {
  id: string;
  name: string;
  handle: string; // @username
  platform: Platform;
  category: Category;
  avatarUrl: string | null;
  followerCount: string;
  description: string;
  overallRating: number;
  reviewCount: number;
  tags: string[]; // Top community tags
  aiAnalysis?: {
    summary: string;
    strengths: string[];
    weaknesses: string[];
    commercialValue: number; // 0-100
  };
  reviews: Review[];
}

export interface UserProfile {
  id: string;
  name: string;
  bio: string;
  avatar: string | null;
  title: string;
  reviewsGiven: number;
  collectedAccounts: string[]; // IDs
}

export interface AppState {
  currentView: 'home' | 'detail' | 'profile';
  selectedAccountId: string | null;
  searchQuery: string;
  selectedCategory: Category | 'ALL';
  isAddingAccount: boolean;
  userProfile: UserProfile;
  accounts: AccountListing[];
}

// Analysis types for detailed audit features
export interface AnalysisCategory {
  name: string;
  score: number;
  feedback: string;
}

export interface ViralPostIdea {
  title: string;
  description: string;
  hashtags: string[];
}

export interface AnalysisResult {
  overallScore: number;
  summary: string;
  categories: AnalysisCategory[];
  strengths: string[];
  weaknesses: string[];
  actionableTips: string[];
  viralPostIdeas: ViralPostIdea[];
}

export interface AuditRecord {
  id: string;
  accountName: string;
  platform: Platform | string;
  summary: string;
  score: number;
  date: string;
  tone: ToneMode;
  result: AnalysisResult;
}