export type BookCondition = 'new' | 'like-new' | 'good' | 'fair';
export type ListingStatus = 'available' | 'sold' | 'reserved';
export type DescriptionTone = 'friendly' | 'academic' | 'concise' | 'exam';

export interface Listing {
  id: string;
  title: string;
  author: string;
  isbn?: string;
  condition: BookCondition;
  price: number;
  tags: string[];
  description: string;
  image_url?: string;
  seller_id: string;
  seller_name: string;
  created_at: string;
  status: ListingStatus;
}

export interface User {
  id: string;
  name: string;
  email: string;
  campus?: string;
  avatar_url?: string;
}

export interface WantedRequest {
  id: string;
  user_id: string;
  user_name: string;
  title?: string;
  tags: string[];
  created_at: string;
}

export interface MatchResult {
  listing: Listing;
  score: number;
  matchedTags: string[];
}

export interface GenerateDescriptionParams {
  title: string;
  author: string;
  condition: BookCondition;
  tags: string[];
  tone?: DescriptionTone;
  extraNotes?: string;
}

export interface PriceEstimateResult {
  recommendedPrice: number;
  minPrice: number;
  maxPrice: number;
  estimatedRetail: number;
  savingsPercentage: number;
  reasoning: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  suggestedAction?: {
    label: string;
    link?: string;
    query?: string;
  };
}

export interface SyllabusMatchResult {
  matchedListingIds: string[];
  courseSummary: string;
  recommendations: {
    listingId?: string;
    bookTitle: string;
    whyNeeded: string;
    topicsCovered: string[];
  }[];
}

