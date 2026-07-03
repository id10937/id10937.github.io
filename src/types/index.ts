export type UserRole = 'founder' | 'investor';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
  verified: boolean;
}

export type BusinessModel = 'B2B' | 'B2C' | 'B2B2C' | 'Marketplace' | 'SaaS';
export type TeamSizeRange = 'Solo' | '2-5' | '6-15' | '15+';
export type FundingRange = '$50k-$250k' | '$250k-$1M' | '$1M+';

export interface Startup {
  id: string;
  name: string;
  description: string;
  industry: string;
  stage: 'Pre-seed' | 'Seed' | 'Series A' | 'Series B' | 'Series C+';
  location: string;
  founderId: string;
  founderName: string;
  founderAvatar?: string;
  pitchVideoUrl: string;
  thumbnailUrl: string;
  problem: string;
  solution: string;
  market: string;
  traction: string;
  fundingGoal: number;
  raisedAmount: number;
  team: TeamMember[];
  aiAnalysis?: AIAnalysis;
  createdAt: string;
  likes: number;
  saves: number;
  interests: number;
  businessModel: BusinessModel;
  teamSize: TeamSizeRange;
}

export interface TeamMember {
  name: string;
  role: string;
  avatar?: string;
  linkedin?: string;
}

export interface AIAnalysis {
  summary: string;
  strengths: string[];
  risks: string[];
  potential: string;
  score: number;
}

export interface FeedItem extends Startup {
  isLiked?: boolean;
  isSaved?: boolean;
  isInterested?: boolean;
  isFollowed?: boolean;
}
