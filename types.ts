
export enum ToneType {
  WITTY = 'Witty & Playful',
  AUTHORITATIVE = 'Authoritative & Expert',
  STORYTELLING = 'Narrative & Emotional',
  MINIMALIST = 'Punchy & Minimalist'
}

export enum Platform {
  LINKEDIN = 'LinkedIn',
  X_TWITTER = 'Twitter/X'
}

export type PostStatus = 'draft' | 'scheduled' | 'published';

export interface GeneratedPost {
  id: string;
  userId: string;
  platform: Platform;
  tone: ToneType;
  content: string;
  imagePrompt: string;
  imageUrl?: string;
  predictionScore: number;
  timestamp: number;
  scheduledAt?: number;
  status: PostStatus;
}

export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  photoURL: string;
  industry: string;
  clonedTone: string;
}
