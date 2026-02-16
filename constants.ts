
import { MoodLog } from './types';

export const APP_NAME = "SoulSync AI";

export const INITIAL_MOOD_LOGS: MoodLog[] = [
  { id: '1', timestamp: Date.now() - 86400000 * 4, mood: 7, energy: 6, stress: 4, note: "Feeling okay today, a bit tired." },
  { id: '2', timestamp: Date.now() - 86400000 * 3, mood: 5, energy: 4, stress: 7, note: "Stressed about the project deadline." },
  { id: '3', timestamp: Date.now() - 86400000 * 2, mood: 8, energy: 8, stress: 3, note: "Great day at the park!" },
  { id: '4', timestamp: Date.now() - 86400000 * 1, mood: 6, energy: 5, stress: 5, note: "Routine day, nothing special." },
];

export const VOICE_NAMES = {
  Kore: 'Kore',
  Puck: 'Puck',
  Charon: 'Charon',
  Fenrir: 'Fenrir',
  Zephyr: 'Zephyr'
};

// High-quality lush green leaves with water drops matching the user's request
export const PRIMARY_BACKGROUND = 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?q=80&w=2072&auto=format&fit=crop';
