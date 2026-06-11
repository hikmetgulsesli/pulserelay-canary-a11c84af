import { useEffect, useReducer, useRef, useCallback } from 'react';
import {
  GameplayPulserelayCanary,
  GameSettingsPulserelayCanary,
} from './screens';
import { gameReducer, initialState } from './features/pulserelay-canary/pulserelay-canary.store';
import { createGameRuntime } from './game/game-runtime';
import { loadPersisted, savePersisted } from './features/pulserelay-canary/pulserelay-canary.repo';
import { exposeAppBridge } from './test/bridge';
import type { GameState } from './features/pulserelay-canary/pulserelay-canary.store';

export default function App() {
  const [state, dispatch] = useReducer(gameReducer, initialState, (init): GameState => {
    const persisted = loadPersisted();
    return { ...init, difficulty: persisted.difficulty, storageReady: true };
  });
  const stateRef = useRef(state);
  stateRef.current = state;

  const getState = useCallback(() => stateRef.current, []);

  const runtimeRef = useRef<ReturnType<typeof createGameRuntime> | null>(null);

  useEffect(() => {
    dispatch({ type: 'BOOTSTRAP' });
    const persisted = loadPersisted();
    if (persisted.difficulty !== stateRef.current.difficulty) {
      dispatch({ type: 'SAVE_PREFERENCES', payload: { difficulty: persisted.difficulty } });
    }
    dispatch({ type: 'STORAGE_READY', payload: { ready: true } });
  }, []);

  useEffect(() => {
    const runtime = createGameRuntime(getState, dispatch);
    runtimeRef.current = runtime;
    runtime.start();
    return () => {
      runtime.stop();
    };
  }, [getState]);

  useEffect(() => {
    if (state.gameOver) {
      const persisted = loadPersisted();
      if (state.score > persisted.highScore) {
        savePersisted({ ...persisted, highScore: state.score });
      }
    }
  }, [state.gameOver, state.score]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        dispatch({ type: 'MOVE_PLAYER', payload: { laneDelta: -1 } });
      } else if (e.key === 'ArrowRight') {
        dispatch({ type: 'MOVE_PLAYER', payload: { laneDelta: 1 } });
      } else if (e.key === 'p' || e.key === 'P') {
        if (stateRef.current.paused) dispatch({ type: 'RESUME' });
        else dispatch({ type: 'PAUSE' });
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const bridge = {
      state,
      actions: {
        pause: () => dispatch({ type: 'PAUSE' }),
        replay: () => dispatch({ type: 'REPLAY' }),
        settings: () => dispatch({ type: 'GO_SETTINGS' }),
        resume: () => dispatch({ type: 'RESUME' }),
        resetToDefaults: () => dispatch({ type: 'RESET_TO_DEFAULTS' }),
        returnToGameplay: () => dispatch({ type: 'GO_GAMEPLAY' }),
        savePreferences: (difficulty: number) => {
          dispatch({ type: 'SAVE_PREFERENCES', payload: { difficulty } });
          const persisted = loadPersisted();
          savePersisted({ ...persisted, difficulty });
        },
        movePlayer: (laneDelta: number) => dispatch({ type: 'MOVE_PLAYER', payload: { laneDelta } }),
        initiateRouting: () => dispatch({ type: 'GO_SETTINGS' }),
        resumeLink: () => dispatch({ type: 'RESUME' }),
        abortSequence: () => dispatch({ type: 'REPLAY' }),
      },
    };
    exposeAppBridge(bridge);
  }, [state]);

  const gameplayActions = {
    'pause-1': () => dispatch({ type: 'PAUSE' }),
    'replay-2': () => dispatch({ type: 'REPLAY' }),
    'settings-3': () => dispatch({ type: 'GO_SETTINGS' }),
    'initiate-routing-4': () => dispatch({ type: 'GO_SETTINGS' }),
    'resume-link-5': () => dispatch({ type: 'RESUME' }),
    'abort-sequence-6': () => dispatch({ type: 'REPLAY' }),
  };

  const settingsActions = {
    'reset-to-defaults-1': () => dispatch({ type: 'RESET_TO_DEFAULTS' }),
    'return-to-gameplay-2': () => dispatch({ type: 'GO_GAMEPLAY' }),
    'save-preferences-3': () => {
      const difficulty = stateRef.current.difficulty;
      dispatch({ type: 'SAVE_PREFERENCES', payload: { difficulty } });
      const persisted = loadPersisted();
      savePersisted({ ...persisted, difficulty });
    },
  };

  const runtimePayload = {
    player: state.player,
    obstacles: state.obstacles,
    shards: state.shards,
    score: state.score,
    energy: state.energy,
    lives: state.lives,
    paused: state.paused,
  };

  return (
    <div
      data-setfarm-root="baseline"
      data-testid="setfarm-app-root"
      className="relative min-h-screen w-full overflow-hidden bg-slate-950 text-slate-50"
    >
      {state.screen === 'gameplay' && (
        <GameplayPulserelayCanary actions={gameplayActions} runtime={runtimePayload} />
      )}
      {state.screen === 'settings' && (
        <GameSettingsPulserelayCanary actions={settingsActions} />
      )}
    </div>
  );
}
