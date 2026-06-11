import { AppPreferences } from './pulserelay-canary.store';

const PREF_KEY = 'pulserelay-canary:preferences';
const HIGH_SCORE_KEY = 'pulserelay-canary:high-score';

export function loadPreferences(): AppPreferences {
  try {
    const raw = localStorage.getItem(PREF_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        difficulty: typeof parsed.difficulty === 'number' ? parsed.difficulty : 1,
        soundEnabled: typeof parsed.soundEnabled === 'boolean' ? parsed.soundEnabled : true,
        speed: typeof parsed.speed === 'number' ? parsed.speed : 1,
      };
    }
  } catch {
    // corrupted data
  }
  return { difficulty: 1, soundEnabled: true, speed: 1 };
}

export function savePreferences(prefs: AppPreferences): void {
  try {
    localStorage.setItem(PREF_KEY, JSON.stringify(prefs));
  } catch {
    // storage unavailable
  }
}

export function loadHighScore(): number {
  try {
    const raw = localStorage.getItem(HIGH_SCORE_KEY);
    if (raw) {
      const parsed = parseInt(raw, 10);
      return isNaN(parsed) ? 0 : parsed;
    }
  } catch {
    // corrupted data
  }
  return 0;
}

export function saveHighScore(score: number): void {
  try {
    localStorage.setItem(HIGH_SCORE_KEY, String(score));
  } catch {
    // storage unavailable
  }
}
