import { describe, it, expect } from "vitest";
import {
  createGame,
  startGame,
  flap,
  tick,
  hitsPipe,
  WORLD,
  type Pipe,
} from "../src/game/engine";

describe("game lifecycle", () => {
  it("starts in the ready state", () => {
    const s = createGame();
    expect(s.status).toBe("ready");
    expect(s.score).toBe(0);
    expect(s.birdY).toBeCloseTo(WORLD.height / 2);
  });

  it("first flap transitions ready -> playing", () => {
    const s = createGame();
    flap(s);
    expect(s.status).toBe("playing");
    expect(s.birdVY).toBe(WORLD.flapVelocity);
    expect(s.pipes.length).toBeGreaterThan(0);
  });

  it("ignores ticks while not playing", () => {
    const s = createGame();
    const before = s.birdY;
    expect(tick(s, 0.5)).toBe(0);
    expect(s.birdY).toBe(before);
  });
});

describe("physics", () => {
  it("gravity pulls the bird down over time", () => {
    const s = createGame();
    startGame(s);
    s.birdVY = 0;
    tick(s, 0.1);
    expect(s.birdVY).toBeGreaterThan(0);
    expect(s.birdY).toBeGreaterThan(WORLD.height / 2);
  });

  it("flap sets an upward velocity", () => {
    const s = createGame();
    startGame(s);
    s.birdVY = 300;
    flap(s);
    expect(s.birdVY).toBe(WORLD.flapVelocity);
    expect(s.birdVY).toBeLessThan(0);
  });

  it("caps the fall speed at maxFallSpeed", () => {
    const s = createGame();
    startGame(s);
    for (let i = 0; i < 200; i++) tick(s, 0.05);
    expect(s.birdVY).toBeLessThanOrEqual(WORLD.maxFallSpeed);
  });
});

describe("collision detection", () => {
  const pipeAtBird = (gapY: number): Pipe => ({
    x: WORLD.birdX - WORLD.pipeWidth / 2,
    gapY,
    scored: false,
  });

  it("no hit when the bird is centered in the gap", () => {
    expect(hitsPipe(300, pipeAtBird(300))).toBe(false);
  });

  it("hits when the bird is above the gap", () => {
    expect(hitsPipe(300 - WORLD.pipeGap, pipeAtBird(300))).toBe(true);
  });

  it("hits when the bird is below the gap", () => {
    expect(hitsPipe(300 + WORLD.pipeGap, pipeAtBird(300))).toBe(true);
  });

  it("ignores pipes that are not horizontally aligned", () => {
    const far: Pipe = { x: WORLD.width + 200, gapY: 0, scored: false };
    expect(hitsPipe(300, far)).toBe(false);
  });
});

describe("scoring and game over", () => {
  it("increments score once when a pipe is cleared", () => {
    const s = createGame();
    startGame(s);
    // Place the pipe's right edge just past the bird so it counts as cleared.
    s.pipes = [
      { x: WORLD.birdX - WORLD.birdRadius - WORLD.pipeWidth - 1, gapY: 300, scored: false },
    ];
    s.birdY = 300; // stay safely inside the gap
    const cleared = tick(s, 0.001);
    expect(cleared).toBe(1);
    expect(s.score).toBe(1);
    // A subsequent tick must not double-count the same pipe.
    tick(s, 0.001);
    expect(s.score).toBe(1);
  });

  it("ends the game when the bird flies into a pipe body", () => {
    const s = createGame();
    startGame(s);
    // Pipe aligned with the bird's X, gap centered high; bird flies low
    // (below the gap) so it should strike the lower pipe body.
    s.pipes = [{ x: WORLD.birdX - WORLD.pipeWidth / 2, gapY: 200, scored: false }];
    s.birdY = 200 + WORLD.pipeGap; // well below the gap
    s.birdVY = 0;
    tick(s, 0.001);
    expect(s.status).toBe("over");
  });

  it("does NOT end the game when the bird is safely inside the gap", () => {
    const s = createGame();
    startGame(s);
    s.pipes = [{ x: WORLD.birdX - WORLD.pipeWidth / 2, gapY: 300, scored: false }];
    s.birdY = 300; // dead center of the gap
    s.birdVY = 0;
    tick(s, 0.001);
    expect(s.status).toBe("playing");
  });

  it("ends the game when the bird hits the ground", () => {
    const s = createGame();
    startGame(s);
    s.birdY = WORLD.height - WORLD.groundHeight - WORLD.birdRadius - 1;
    s.birdVY = WORLD.maxFallSpeed;
    tick(s, 0.2);
    expect(s.status).toBe("over");
  });

  it("records a new best score on game over", () => {
    const s = createGame(2);
    startGame(s);
    s.score = 5;
    s.birdY = WORLD.height; // force ground collision
    tick(s, 0.001);
    expect(s.status).toBe("over");
    expect(s.best).toBe(5);
  });
});

describe("determinism", () => {
  it("produces identical pipe layouts for the same seed", () => {
    const run = () => {
      const s = createGame(0, 42);
      startGame(s);
      for (let i = 0; i < 120; i++) {
        s.birdY = s.pipes[0]?.gapY ?? WORLD.height / 2; // survive
        tick(s, 0.05);
      }
      return s.pipes.map((p) => Math.round(p.gapY));
    };
    expect(run()).toEqual(run());
  });
});
