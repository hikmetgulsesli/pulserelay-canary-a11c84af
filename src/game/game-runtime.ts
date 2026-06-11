import type { GameState, GameAction } from '../features/pulserelay-canary/pulserelay-canary.store';

export interface GameRuntime {
  getState: () => GameState;
  dispatch: (action: GameAction) => void;
  tick: (dt: number) => void;
  start: () => void;
  stop: () => void;
}

export function createGameRuntime(
  getState: () => GameState,
  dispatch: (action: GameAction) => void
): GameRuntime {
  let intervalId: ReturnType<typeof setInterval> | null = null;

  const tick = (dt: number) => {
    dispatch({ type: 'TICK', payload: { dt } });
  };

  const start = () => {
    if (intervalId) return;
    intervalId = setInterval(() => {
      tick(16);
    }, 16);
  };

  const stop = () => {
    if (intervalId) {
      clearInterval(intervalId);
      intervalId = null;
    }
  };

  return { getState, dispatch, tick, start, stop };
}
