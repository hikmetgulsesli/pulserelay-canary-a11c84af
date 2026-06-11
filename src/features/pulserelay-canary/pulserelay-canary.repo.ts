const STORAGE_KEY = 'pulserelay-canary-v1';

export interface PersistedData {
  highScore: number;
  difficulty: number;
}

export const defaultPersisted: PersistedData = {
  highScore: 0,
  difficulty: 1,
};

export function loadPersisted(): PersistedData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...defaultPersisted };
    const parsed = JSON.parse(raw) as Partial<PersistedData>;
    return {
      highScore: typeof parsed.highScore === 'number' ? parsed.highScore : 0,
      difficulty: typeof parsed.difficulty === 'number' ? parsed.difficulty : 1,
    };
  } catch {
    return { ...defaultPersisted };
  }
}

export function savePersisted(data: PersistedData): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // storage full or disabled
  }
}
