export enum Difficulty {
  EASY = 'easy',
  NORMAL = 'normal',
  HARD = 'hard',
  EXTREME = 'extreme'
}

export enum HintType {
  BASIC = 'basic',
  CRITICAL = 'critical',
  EMERGENCY = 'emergency'
}

export interface Hint {
  id: string;
  title: string;
  content: string;
  order: number;
  hint_type: HintType;
}

export interface Theme {
  id: string;
  name: string;
  difficulty: Difficulty;
  genre: string;
  play_time_min: number;
  max_players: number;
  description: string;
  hints: Hint[];
  imageUrl?: string; // Added for UI visuals
}

export interface StoreConfig {
  primary_color: string;
  secondary_color: string;
  dashboard_theme: 'light' | 'dark' | 'custom';
  hint_card_style: 'minimal' | 'glass' | 'retro' | 'neon' | 'paper';
}

// AI Response Types based on the user's schema
export interface AIResponse {
  result: any;
  message: string;
}

export interface ThemeDashboardStats {
  total_hints: number;
  most_used_hint: string;
  avg_hint_request_time: string;
  completion_rate: number;
  difficulty_breakdown?: { name: string; value: number }[];
}

export interface HintStatistics {
  usage_counts: { hint_id: string; count: number; title: string }[];
  difficulty_correlation: string;
}