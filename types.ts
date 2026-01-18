
export interface ImageData {
  base64: string;
  mimeType: string;
}

export interface PromptIdea {
  title: string;
  prompt: string;
  script?: string;
  hookType?: string;
  timing?: string;
  action?: string;
}

export interface StoryboardData {
  sceneTitle: string;
  visual: string;
  motion: string;
  audio: string;
  screen_text: string;
  aspect_ratio: string;
  imagePrompt: string; // Internal use for image generation
  imageUrl?: string;
}

export interface StoryboardSet {
  framework: string;
  language: string;
  scenes: StoryboardData[];
}

export interface GeneratedResult {
  id: string;
  title: string;
  prompt: string;
  script?: string;
  hookType?: string;
  timing?: string;
  action?: string;
  imageUrl?: string;
  loading: boolean;
  error?: string;
}

export interface ThemeState {
  isDark: boolean;
}

export type MarketingFramework = 'AIDA' | 'PAS' | 'Before-After' | 'UGC-Style';
export type AppLanguage = 'Malay' | 'Indonesian' | 'English';
export type UgcTemplate = 'FOOD REVIEW' | 'SELFIE' | 'SELLING' | 'CAR TALKING' | 'MIRROR SELFIE' | 'REACTION TO COMMENT STYLE' | 'SOCIAL MEDIA LIVE';
