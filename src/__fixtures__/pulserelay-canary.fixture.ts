import { AppState, AppPreferences } from '../features/pulserelay-canary/pulserelay-canary.store';
import { GameRuntimeState } from '../game/game-runtime';

export const defaultPreferences: AppPreferences = {
  difficulty: 1,
  soundEnabled: true,
  speed: 1,
};

export const customPreferences: AppPreferences = {
  difficulty: 3,
  soundEnabled: false,
  speed: 2,
};

export const runtimeFixture: GameRuntimeState = {
  player: { lane: 1, position: 10 },
  obstacles: [
    { lane: 0, position: 500 },
    { lane: 2, position: 800 },
  ],
  shards: [
    { lane: 1, position: 300 },
  ],
  score: 1200,
  energy: 75,
  lives: 2,
  paused: false,
  gameOver: false,
  difficulty: 1,
  speed: 1,
  tick: 240,
};

export const pausedRuntimeFixture: GameRuntimeState = {
  ...runtimeFixture,
  paused: true,
};

export const gameOverRuntimeFixture: GameRuntimeState = {
  ...runtimeFixture,
  gameOver: true,
  lives: 0,
};

export const appStateFixture: AppState = {
  screen: 'gameplay',
  runtime: runtimeFixture,
  highScore: 5000,
  preferences: defaultPreferences,
  lastError: null,
};

export const settingsStateFixture: AppState = {
  ...appStateFixture,
  screen: 'settings',
};
