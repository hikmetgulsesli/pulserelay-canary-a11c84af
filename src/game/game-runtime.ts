export interface RuntimeEntity {
  lane: number;
  position: number;
}

export interface GameRuntimeState {
  player: RuntimeEntity;
  obstacles: RuntimeEntity[];
  shards: RuntimeEntity[];
  score: number;
  energy: number;
  lives: number;
  paused: boolean;
  gameOver: boolean;
  difficulty: number;
  speed: number;
  tick: number;
}

export type GameRuntimeCallback = (state: GameRuntimeState) => void;

const LANES = 3;
const TRACK_LENGTH = 1000;
const COLLISION_DISTANCE = 12;
const SHARD_COLLECT_DISTANCE = 12;
const MAX_ENERGY = 100;

export function createInitialRuntimeState(
  difficulty = 1,
  speed = 1
): GameRuntimeState {
  return {
    player: { lane: 1, position: 10 },
    obstacles: [],
    shards: [],
    score: 0,
    energy: MAX_ENERGY,
    lives: 3,
    paused: false,
    gameOver: false,
    difficulty,
    speed,
    tick: 0,
  };
}

export class GameRuntime {
  private state: GameRuntimeState;
  private rafId: number | null = null;
  private lastTime = 0;
  private spawnTimer = 0;
  private shardSpawnTimer = 0;
  private callback: GameRuntimeCallback;

  constructor(callback: GameRuntimeCallback, initial?: GameRuntimeState) {
    this.callback = callback;
    this.state = initial ? { ...initial } : createInitialRuntimeState();
  }

  getState(): GameRuntimeState {
    return { ...this.state };
  }

  setState(partial: Partial<GameRuntimeState>) {
    this.state = { ...this.state, ...partial };
  }

  movePlayer(delta: number) {
    if (this.state.paused || this.state.gameOver) return;
    const newLane = this.state.player.lane + delta;
    if (newLane >= 0 && newLane < LANES) {
      this.state.player = { ...this.state.player, lane: newLane };
    }
  }

  start() {
    if (this.rafId !== null) return;
    this.lastTime = performance.now();
    this.rafId = requestAnimationFrame((t) => this.loop(t));
  }

  stop() {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  reset(difficulty = this.state.difficulty, speed = this.state.speed) {
    this.stop();
    this.state = createInitialRuntimeState(difficulty, speed);
    this.spawnTimer = 0;
    this.shardSpawnTimer = 0;
    this.start();
  }

  private loop = (time: number) => {
    const dt = Math.min((time - this.lastTime) / 1000, 0.1);
    this.lastTime = time;

    if (!this.state.paused && !this.state.gameOver) {
      this.update(dt);
    }

    this.callback(this.getState());
    this.rafId = requestAnimationFrame((t) => this.loop(t));
  };

  private update(dt: number) {
    this.state.tick += 1;
    const moveSpeed = 30 * this.state.speed * (1 + this.state.difficulty * 0.2);

    // Move obstacles
    this.state.obstacles = this.state.obstacles
      .map((o) => ({ ...o, position: o.position - moveSpeed * dt }))
      .filter((o) => o.position > -20);

    // Move shards
    this.state.shards = this.state.shards
      .map((s) => ({ ...s, position: s.position - moveSpeed * dt }))
      .filter((s) => s.position > -20);

    // Spawn obstacles
    this.spawnTimer += dt;
    const spawnInterval = Math.max(0.5, 2 - this.state.difficulty * 0.3);
    if (this.spawnTimer >= spawnInterval) {
      this.spawnTimer = 0;
      const lane = Math.floor(Math.random() * LANES);
      this.state.obstacles.push({ lane, position: TRACK_LENGTH });
    }

    // Spawn shards
    this.shardSpawnTimer += dt;
    if (this.shardSpawnTimer >= spawnInterval * 1.5) {
      this.shardSpawnTimer = 0;
      const lane = Math.floor(Math.random() * LANES);
      this.state.shards.push({ lane, position: TRACK_LENGTH });
    }

    // Collision detection
    const playerPos = this.state.player.position;
    for (const obs of this.state.obstacles) {
      if (
        obs.lane === this.state.player.lane &&
        Math.abs(obs.position - playerPos) < COLLISION_DISTANCE
      ) {
        this.state.lives -= 1;
        this.state.energy = Math.max(0, this.state.energy - 20);
        if (this.state.lives <= 0) {
          this.state.gameOver = true;
        }
        // Remove the obstacle to avoid multiple hits
        obs.position = -100;
      }
    }

    // Shard collection
    for (const shard of this.state.shards) {
      if (
        shard.lane === this.state.player.lane &&
        Math.abs(shard.position - playerPos) < SHARD_COLLECT_DISTANCE
      ) {
        this.state.score += 50;
        this.state.energy = Math.min(MAX_ENERGY, this.state.energy + 10);
        shard.position = -100;
      }
    }

    // Passive score
    this.state.score += Math.floor(dt * 10);

    // Energy drain
    this.state.energy = Math.max(0, this.state.energy - dt * 2);
    if (this.state.energy <= 0 && !this.state.gameOver) {
      this.state.lives -= 1;
      this.state.energy = MAX_ENERGY;
      if (this.state.lives <= 0) {
        this.state.gameOver = true;
      }
    }
  }
}
