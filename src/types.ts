export type ScreenId = 
  | 'home'
  | 'search'
  | 'provider_profile'
  | 'post_job'
  | 'chat'
  | 'kyc'
  | 'dashboard'
  | 'earnings'
  | 'mission_detail'
  | 'reviews'
  | 'my_profile'
  | 'settings';

export type UserRole = 'client' | 'provider';
export type DeviceFrameType = 'ios' | 'android' | 'fluid';
export type Currency = 'FCFA' | 'EUR';

export interface Provider {
  id: string;
  name: string;
  avatar: string;
  title: string;
  category: string;
  rating: number;
  reviewCount: number;
  location: string;
  distance?: string;
  verified: boolean;
  diplomaVerified?: boolean;
  experienceYears: number;
  availability: string;
  languages: string[];
  bio: string;
  hourlyRate: number;
  skills: string[];
  portfolio: {
    id: string;
    title: string;
    image: string;
  }[];
}

export interface Review {
  id: string;
  authorName: string;
  authorAvatar?: string;
  initials?: string;
  timeAgo: string;
  rating: number;
  comment: string;
  categoryTag: string;
}

export interface ChatMessage {
  id: string;
  senderId: 'user' | 'provider';
  text?: string;
  timestamp: string;
  image?: string;
  attachment?: {
    name: string;
    size: string;
    type: string;
  };
  isStatusBanner?: boolean;
}

export interface Mission {
  id: string;
  title: string;
  description: string;
  status: 'en_cours' | 'en_attente' | 'terminee';
  price: number;
  currency: Currency;
  dateStr: string;
  location: string;
  client: {
    name: string;
    avatar: string;
    rating: number;
    reviewCount: number;
    phone?: string;
  };
  category: string;
  progressPercent?: number;
}

export interface Transaction {
  id: string;
  title: string;
  dateStr: string;
  location?: string;
  amount: number;
  type: 'earning' | 'withdrawal';
  status: 'Payé' | 'En attente' | 'Effectué';
  icon: 'plumbing' | 'electric' | 'withdraw';
}

export interface Conversation {
  id: string;
  provider: Provider;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  messages: ChatMessage[];
}

export interface ClientJobRequest {
  id: string;
  title: string;
  description: string;
  payType: 'fixed' | 'hourly';
  budget: string;
  duration: string;
  timing: string;
  location: string;
  status: 'Recherche d’artisan' | 'Devis reçu' | 'En cours' | 'Terminé';
  proposalsCount: number;
  createdAt: string;
}

export interface KYCState {
  cniAttached: boolean;
  cniFileName?: string;
  diplomaAttached: boolean;
  diplomaFileName: string;
  residenceAttached: boolean;
  residenceFileName?: string;
  status: 'en_cours' | 'valide' | 'refuse';
}
