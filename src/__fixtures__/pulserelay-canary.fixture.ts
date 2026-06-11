import type { GameState } from '../features/pulserelay-canary/pulserelay-canary.store';

export const fixtureGameState: GameState = {
  screen: 'gameplay',
  score: 42,
  lives: 2,
  energy: 80,
  paused: false,
  gameOver: false,
  level: 1,
  difficulty: 2,
  lastError: null,
  storageReady: true,
  player: { lane: 1, position: 0 },
  obstacles: [{ lane: 0, position: 30 }, { lane: 2, position: 60 }],
  shards: [{ lane: 1, position: 45 }],
};

export const fixturePausedState: GameState = {
  ...fixtureGameState,
  paused: true,
  screen: 'settings',
};

export const fixtureGameOverState: GameState = {
  ...fixtureGameState,
  gameOver: true,
  lives: 0,
  energy: 0,
};
