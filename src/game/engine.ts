// Pure, framework-free game logic for Sky Hopper.
// Kept free of DOM/canvas so it can be unit tested in isolation.

export const WORLD = {
  width: 360,
  height: 640,
  gravity: 1400, // px / s^2
  flapVelocity: -430, // px / s (upward)
  maxFallSpeed: 620,
  birdX: 96,
  birdRadius: 16,
  pipeWidth: 62,
  pipeGap: 176,
  pipeSpeed: 150, // px / s
  pipeSpacing: 240, // horizontal distance between pipe pairs
  groundHeight: 96,
} as const;

export type GameStatus = "ready" | "playing" | "over";

export interface Pipe {
  x: number; // left edge
  gapY: number; // vertical center of the gap
  scored: boolean;
}

export interface GameState {
  status: GameStatus;
  birdY: number;
  birdVY: number;
  rotation: number; // radians, for rendering
  pipes: Pipe[];
  score: number;
  best: number;
  elapsed: number;
  spawnTimer: number;
  seed: number;
}

// Deterministic PRNG (mulberry32) so gameplay/tests are reproducible.
function nextRandom(state: GameState): number {
  state.seed |= 0;
  state.seed = (state.seed + 0x6d2b79f5) | 0;
  let t = Math.imul(state.seed ^ (state.seed >>> 15), 1 | state.seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

function randomGapY(state: GameState): number {
  const margin = WORLD.pipeGap / 2 + 40;
  const playable = WORLD.height - WORLD.groundHeight;
  return margin + nextRandom(state) * (playable - margin * 2);
}

export function createGame(best = 0, seed = 1): GameState {
  return {
    status: "ready",
    birdY: WORLD.height / 2,
    birdVY: 0,
    rotation: 0,
    pipes: [],
    score: 0,
    best,
    elapsed: 0,
    spawnTimer: 0,
    seed,
  };
}

export function startGame(state: GameState): void {
  if (state.status === "playing") return;
  state.status = "playing";
  state.birdY = WORLD.height / 2;
  state.birdVY = WORLD.flapVelocity;
  state.rotation = 0;
  state.pipes = [];
  state.score = 0;
  state.elapsed = 0;
  state.spawnTimer = 0;
  // First pipe starts off-screen to the right.
  state.pipes.push({ x: WORLD.width + 40, gapY: randomGapY(state), scored: false });
}

export function flap(state: GameState): void {
  if (state.status === "ready") {
    startGame(state);
    return;
  }
  if (state.status !== "playing") return;
  state.birdVY = WORLD.flapVelocity;
}

/** Circle (bird) vs. rectangle (pipe) collision test. */
export function hitsPipe(birdY: number, pipe: Pipe): boolean {
  const bx = WORLD.birdX;
  const r = WORLD.birdRadius;
  const withinX = bx + r > pipe.x && bx - r < pipe.x + WORLD.pipeWidth;
  if (!withinX) return false;
  const gapTop = pipe.gapY - WORLD.pipeGap / 2;
  const gapBottom = pipe.gapY + WORLD.pipeGap / 2;
  const insideGap = birdY - r > gapTop && birdY + r < gapBottom;
  return !insideGap;
}

function endGame(state: GameState): void {
  state.status = "over";
  if (state.score > state.best) state.best = state.score;
}

/**
 * Advance the simulation by `dt` seconds. Returns the number of pipes
 * newly cleared this tick (useful for sound/particle hooks and tests).
 */
export function tick(state: GameState, dt: number): number {
  if (state.status !== "playing") return 0;

  state.elapsed += dt;
  state.birdVY = Math.min(state.birdVY + WORLD.gravity * dt, WORLD.maxFallSpeed);
  state.birdY += state.birdVY * dt;
  state.rotation = Math.max(-0.5, Math.min(1.3, state.birdVY / 500));

  // Move pipes and spawn new ones by spacing.
  for (const pipe of state.pipes) pipe.x -= WORLD.pipeSpeed * dt;
  const last = state.pipes[state.pipes.length - 1];
  if (last && WORLD.width - last.x >= WORLD.pipeSpacing) {
    state.pipes.push({ x: WORLD.width, gapY: randomGapY(state), scored: false });
  }
  state.pipes = state.pipes.filter((p) => p.x + WORLD.pipeWidth > -10);

  // Scoring: bird passes the right edge of a pipe.
  let cleared = 0;
  for (const pipe of state.pipes) {
    if (!pipe.scored && pipe.x + WORLD.pipeWidth < WORLD.birdX - WORLD.birdRadius) {
      pipe.scored = true;
      state.score += 1;
      cleared += 1;
    }
  }

  // Collisions: ground, ceiling, pipes.
  const floorY = WORLD.height - WORLD.groundHeight;
  if (state.birdY + WORLD.birdRadius >= floorY) {
    state.birdY = floorY - WORLD.birdRadius;
    endGame(state);
    return cleared;
  }
  if (state.birdY - WORLD.birdRadius <= 0) {
    state.birdY = WORLD.birdRadius;
    state.birdVY = 0;
  }
  for (const pipe of state.pipes) {
    if (hitsPipe(state.birdY, pipe)) {
      endGame(state);
      return cleared;
    }
  }
  return cleared;
}
