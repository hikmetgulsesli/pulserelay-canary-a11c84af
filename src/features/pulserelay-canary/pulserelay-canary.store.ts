export type GameScreen = 'gameplay' | 'settings';

export interface GameState {
  screen: GameScreen;
  score: number;
  lives: number;
  energy: number;
  paused: boolean;
  gameOver: boolean;
  level: number;
  difficulty: number;
  lastError: string | null;
  storageReady: boolean;
  player: { lane: number; position: number };
  obstacles: Array<{ lane: number; position: number }>;
  shards: Array<{ lane: number; position: number }>;
}

export const initialState: GameState = {
  screen: 'gameplay',
  score: 0,
  lives: 3,
  energy: 100,
  paused: false,
  gameOver: false,
  level: 1,
  difficulty: 1,
  lastError: null,
  storageReady: false,
  player: { lane: 1, position: 0 },
  obstacles: [],
  shards: [],
};

export type GameAction =
  | { type: 'BOOTSTRAP' }
  | { type: 'TICK'; payload: { dt: number } }
  | { type: 'PAUSE' }
  | { type: 'RESUME' }
  | { type: 'REPLAY' }
  | { type: 'GO_SETTINGS' }
  | { type: 'GO_GAMEPLAY' }
  | { type: 'SAVE_PREFERENCES'; payload: { difficulty: number } }
  | { type: 'RESET_TO_DEFAULTS' }
  | { type: 'MOVE_PLAYER'; payload: { laneDelta: number } }
  | { type: 'SET_ERROR'; payload: { message: string } }
  | { type: 'CLEAR_ERROR' }
  | { type: 'STORAGE_READY'; payload: { ready: boolean } };

export function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'BOOTSTRAP':
      return { ...initialState, screen: 'gameplay' as GameScreen };
    case 'TICK': {
      if (state.paused || state.gameOver) return state;
      let { player, obstacles, shards, score, energy, lives } = state;
      const speed = 2 + state.difficulty * 0.5;
      obstacles = obstacles
        .map((o) => ({ ...o, position: o.position + speed }))
        .filter((o) => o.position < 100);
      shards = shards
        .map((s) => ({ ...s, position: s.position + speed }))
        .filter((s) => s.position < 100);
      if (Math.random() < 0.02 * state.difficulty) {
        obstacles = [...obstacles, { lane: Math.floor(Math.random() * 3), position: -5 }];
      }
      if (Math.random() < 0.01 * state.difficulty) {
        shards = [...shards, { lane: Math.floor(Math.random() * 3), position: -5 }];
      }
      const hitObstacle = obstacles.some(
        (o) => o.lane === player.lane && o.position > 85 && o.position < 95
      );
      const collectShard = shards.some(
        (s) => s.lane === player.lane && s.position > 85 && s.position < 95
      );
      if (hitObstacle) {
        energy = Math.max(0, energy - 20);
        lives = energy <= 0 ? Math.max(0, lives - 1) : lives;
        obstacles = obstacles.filter(
          (o) => !(o.lane === player.lane && o.position > 85 && o.position < 95)
        );
      }
      if (collectShard) {
        score += 10;
        shards = shards.filter(
          (s) => !(s.lane === player.lane && s.position > 85 && s.position < 95)
        );
      }
      const gameOver = lives <= 0;
      return { ...state, obstacles, shards, score, energy, lives, gameOver };
    }
    case 'PAUSE':
      return { ...state, paused: true };
    case 'RESUME':
      return { ...state, paused: false };
    case 'REPLAY':
      return { ...initialState, screen: 'gameplay' as GameScreen, difficulty: state.difficulty, storageReady: state.storageReady };
    case 'GO_SETTINGS':
      return { ...state, screen: 'settings' as GameScreen, paused: true };
    case 'GO_GAMEPLAY':
      return { ...state, screen: 'gameplay' as GameScreen, paused: false };
    case 'SAVE_PREFERENCES':
      return { ...state, difficulty: action.payload.difficulty };
    case 'RESET_TO_DEFAULTS':
      return { ...state, difficulty: 1 };
    case 'MOVE_PLAYER': {
      const lane = Math.max(0, Math.min(2, state.player.lane + action.payload.laneDelta));
      return { ...state, player: { ...state.player, lane } };
    }
    case 'SET_ERROR':
      return { ...state, lastError: action.payload.message };
    case 'CLEAR_ERROR':
      return { ...state, lastError: null };
    case 'STORAGE_READY':
      return { ...state, storageReady: action.payload.ready };
    default:
      return state;
  }
}
