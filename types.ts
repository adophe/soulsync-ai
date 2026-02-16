
export enum BeliefSystem {
  CHRISTIAN = 'Christian',
  STRENGH_BASED = 'Strength-Based Affirmations',
  STOIC = 'Stoic Philosophy',
  MINDFULNESS = 'Mindfulness & Presence',
  SECULAR = 'Secular Inspiration'
}

export interface UserGoals {
  mood: number;
  energy: number;
}

export interface UserProfile {
  name: string;
  beliefSystem: BeliefSystem;
  registeredAt: number;
  goals?: UserGoals;
  preferredVoice?: string;
}

export interface MoodLog {
  id: string;
  timestamp: number;
  mood: number; // 1-10
  energy: number; // 1-10
  stress: number; // 1-10
  note: string;
}

export interface AIInsight {
  summary: string;
  recommendations: string[];
  affirmation: string;
}

export interface ReminderSettings {
  enabled: boolean;
  time: string; // "HH:MM"
  lastNotifiedDate: string | null;
}
