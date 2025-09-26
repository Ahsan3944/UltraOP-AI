export enum GenerationStatus {
  Idle,
  Loading,
  Success,
  Error,
}

export enum AspectRatio {
  '16:9' = '16:9',
  '9:16' = '9:16',
  '4:3' = '4:3',
  '3:4' = '3:4',
  '1:1' = '1:1',
}

export enum GenerationMode {
  VideoAndThumbnails = 'Video & Thumbnails',
  VideoOnly = 'Video Only',
  ThumbnailsOnly = 'Thumbnails Only',
}

export enum ThumbnailStyle {
  Standard = 'Standard',
  Cinematic = 'Cinematic',
  Vibrant = 'Vibrant',
  Retro = 'Retro',
  Monochrome = 'Monochrome',
  Gaming = 'Gaming',
  Vlog = 'Vlog/Travel',
  Tech = 'Tech/Review',
  Funny = 'Funny/Entertainment',
  Education = 'Education',
}

// Fix: Moved GenerationOptions here to break circular dependency and export it correctly.
export interface GenerationOptions {
  prompt: string;
  mode: GenerationMode;
  aspectRatio: AspectRatio;
  faceImage?: File | null;
  textOverlay?: string;
  stylePreset?: ThumbnailStyle;
  facePrompt?: string;
  removeFaceBackground?: boolean;
  elements?: string;
  faceStrength?: number;
}

export type GenerationResult = {
  videoUrl: string | null;
  thumbnailUrls: string[] | null;
};

// --- Authentication and User Types ---

export interface User {
  id: number;
  displayName: string;
  email: string;
  pictureUrl: string;
  clientId: string;
  apiKey?: string; // The plaintext key is only available once on first login
}

// --- History Types ---

export interface HistoryItem {
  id: number;
  prompt: string;
  options: GenerationOptions;
  video_url: string | null;
  thumbnail_urls: string[] | null;
  share_id?: string | null;
  created_at: string;
}
