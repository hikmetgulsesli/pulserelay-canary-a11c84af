import type { GameState, GameAction } from '../features/pulserelay-canary/pulserelay-canary.store';

export interface AppBridge {
  state: GameState;
  actions: {
    pause: () => void;
    replay: () => void;
    settings: () => void;
    resume: () => void;
    resetToDefaults: () => void;
    returnToGameplay: () => void;
    savePreferences: (difficulty: number) => void;
    movePlayer: (laneDelta: number) => void;
    initiateRouting: () => void;
    resumeLink: () => void;
    abortSequence: () => void;
  };
}

export function exposeAppBridge(bridge: AppBridge): void {
  (window as unknown as Record<string, unknown>).app = bridge;
  (globalThis as unknown as Record<string, unknown>).app = bridge;
}

export function getAppBridge(): AppBridge | undefined {
  return ((window as unknown as Record<string, unknown>).app ?? (globalThis as unknown as Record<string, unknown>).app) as AppBridge | undefined;
}
