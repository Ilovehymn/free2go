export enum AppState {
  ONBOARDING = 'ONBOARDING',
  DASHBOARD = 'DASHBOARD',
  ENCOUNTER = 'ENCOUNTER',
  MAP = 'MAP',
  LIBRARY = 'LIBRARY',
  COMMUNITY = 'COMMUNITY',
  PROFILE = 'PROFILE'
}

export interface Law {
  id: string;
  title: string;
  jurisdiction: 'Federal' | 'State' | 'County';
  summary: string;
  citation: string;
  lastUpdated?: string; // ISO Date string
  verified?: boolean;   // If verified by legal team
  tags?: string[];
}

export interface ForumPost {
  id: string;
  author: string;
  content: string;
  likes: number;
  timestamp: string;
  tags: string[];
}

export interface EncounterLog {
  id: string;
  date: string;
  location: string;
  transcript: string[];
  summary: string;
}

export interface Message {
  role: 'user' | 'assistant' | 'officer';
  content: string;
}

export interface GeminiResponse {
  legalAnalysis: string;
  bestResponse: string;
  tacticAnalysis: string;
  tone: 'calm' | 'assertive' | 'compliant' | 'warning';
}

export interface OfficerProfile {
  id: string;
  badgeNumber: string;
  department: string;
  totalEncounters: number;
  flaggedCount: number;
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH';
  commonTactics: string[];
}

export interface EncounterMapData {
  id: string;
  lat: number;
  lng: number;
  type: 'TRAFFIC' | 'SEARCH' | 'ARREST' | 'CHECKPOINT' | 'OTHER';
  status: 'LIVE' | 'COMPLETED';
  tier: 'BASIC' | 'DETAILED';
  timestamp: number;
}
