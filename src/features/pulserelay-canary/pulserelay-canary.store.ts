import { useCallback, useEffect, useRef, useState } from 'react';
import {
  GameRuntime,
  GameRuntimeState,
  createInitialRuntimeState,
} from '../../game/game-runtime';
import {
  loadPreferences,
  loadHighScore,
  savePreferences,
  saveHighScore,
} from './pulserelay-canary.repo';

export type Screen = 'gameplay' | 'settings';

export interface AppPreferences {
  difficulty: number;
  soundEnabled: boolean;
  speed: number;
}

export interface AppState {
  screen: Screen;
  runtime: GameRuntimeState;
  highScore: number;
  preferences: AppPreferences;
  lastError: string | null;
}

export interface AppActions {
  setScreen: (screen: Screen) => void;
  moveLeft: () => void;
  moveRight: () => void;
  pause: () => void;
  resume: () => void;
  replay: () => void;
  resetToDefaults: () => void;
  savePreferences: (prefs: AppPreferences) => void;
  dismissError: () => void;
}

function createInitialAppState(): AppState {
  const preferences = loadPreferences();
  return {
    screen: 'gameplay',
    runtime: createInitialRuntimeState(preferences.difficulty, preferences.speed),
    highScore: loadHighScore(),
    preferences,
    lastError: null,
  };
}

export function usePulseRelayCanary() {
  const runtimeRef = useRef<GameRuntime | null>(null);
  const [state, setState] = useState<AppState>(createInitialAppState);

  // Initialize runtime
  useEffect(() => {
    const runtime = new GameRuntime((runtimeState) => {
      setState((prev) => {
        let highScore = prev.highScore;
        if (runtimeState.gameOver && runtimeState.score > highScore) {
          highScore = runtimeState.score;
          saveHighScore(highScore);
        }
        return {
          ...prev,
          runtime: runtimeState,
          highScore,
        };
      });
    }, state.runtime);

    runtimeRef.current = runtime;
    runtime.start();

    return () => {
      runtime.stop();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const setScreen = useCallback((screen: Screen) => {
    setState((prev) => ({ ...prev, screen }));
  }, []);

  const moveLeft = useCallback(() => {
    runtimeRef.current?.movePlayer(-1);
  }, []);

  const moveRight = useCallback(() => {
    runtimeRef.current?.movePlayer(1);
  }, []);

  const pause = useCallback(() => {
    runtimeRef.current?.setState({ paused: true });
  }, []);

  const resume = useCallback(() => {
    runtimeRef.current?.setState({ paused: false });
  }, []);

  const replay = useCallback(() => {
    const current = runtimeRef.current;
    if (!current) return;
    const prefs = loadPreferences();
    current.reset(prefs.difficulty, prefs.speed);
  }, []);

  const resetToDefaults = useCallback(() => {
    const defaults: AppPreferences = { difficulty: 1, soundEnabled: true, speed: 1 };
    savePreferences(defaults);
    setState((prev) => ({ ...prev, preferences: defaults }));
  }, []);

  const savePreferencesAction = useCallback((prefs: AppPreferences) => {
    savePreferences(prefs);
    setState((prev) => ({ ...prev, preferences: prefs }));
    runtimeRef.current?.setState({
      difficulty: prefs.difficulty,
      speed: prefs.speed,
    });
  }, []);

  const dismissError = useCallback(() => {
    setState((prev) => ({ ...prev, lastError: null }));
  }, []);

  return {
    state,
    actions: {
      setScreen,
      moveLeft,
      moveRight,
      pause,
      resume,
      replay,
      resetToDefaults,
      savePreferences: savePreferencesAction,
      dismissError,
    },
  };
}
