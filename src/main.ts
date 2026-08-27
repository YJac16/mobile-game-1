import "./style.css";
import { createGame, flap, tick, WORLD, GameState } from "./game/engine";
import { render, spawnFlapBurst } from "./game/render";

const BEST_KEY = "sky-hopper-best";

const canvas = document.getElementById("game") as HTMLCanvasElement;
const ctx = canvas.getContext("2d")!;
const scoreEl = document.getElementById("score")!;
const overlay = document.getElementById("overlay")!;
const overlayTitle = document.getElementById("overlay-title")!;
const overlayText = document.getElementById("overlay-text")!;
const bestEl = document.getElementById("best")!;

let dpr = 1;
let scale = 1;

function resize(): void {
  dpr = Math.min(window.devicePixelRatio || 1, 3);
  const availW = window.innerWidth;
  const availH = window.innerHeight;
  // Fit the fixed logical world into the viewport (letterboxed if needed).
  scale = Math.min(availW / WORLD.width, availH / WORLD.height);
  const cssW = WORLD.width * scale;
  const cssH = WORLD.height * scale;
  canvas.style.width = `${cssW}px`;
  canvas.style.height = `${cssH}px`;
  canvas.width = Math.round(cssW * dpr);
  canvas.height = Math.round(cssH * dpr);
}

window.addEventListener("resize", resize);
resize();

const best = Number(localStorage.getItem(BEST_KEY) || 0);
let state: GameState = createGame(best);

function updateOverlay(): void {
  if (state.status === "ready") {
    overlay.classList.remove("hidden");
    overlayTitle.textContent = "Sky Hopper";
    overlayText.textContent = "Tap, click, or press Space to fly";
    scoreEl.style.opacity = "0";
  } else if (state.status === "over") {
    overlay.classList.remove("hidden");
    overlayTitle.textContent = "Game Over";
    overlayText.textContent = "Tap to play again";
    scoreEl.style.opacity = "0";
  } else {
    overlay.classList.add("hidden");
    scoreEl.style.opacity = "1";
  }
  bestEl.textContent = `Best: ${state.best}`;
}

function doFlap(): void {
  const wasReady = state.status === "ready" || state.status === "over";
  if (state.status === "over") {
    const carriedBest = state.best;
    state = createGame(carriedBest);
  }
  flap(state);
  if (state.status === "playing") spawnFlapBurst(state.birdY);
  if (wasReady) updateOverlay();
}

canvas.addEventListener("pointerdown", (e) => {
  e.preventDefault();
  doFlap();
});
window.addEventListener("keydown", (e) => {
  if (e.code === "Space" || e.code === "ArrowUp") {
    e.preventDefault();
    doFlap();
  }
});

let last = performance.now();
let lastScore = 0;
let lastStatus: GameState["status"] = state.status;

function frame(now: number): void {
  const dt = Math.min((now - last) / 1000, 1 / 30);
  last = now;

  tick(state, dt);

  if (state.score !== lastScore) {
    lastScore = state.score;
    scoreEl.textContent = String(state.score);
  }
  if (state.status !== lastStatus) {
    lastStatus = state.status;
    if (state.status === "over") {
      localStorage.setItem(BEST_KEY, String(state.best));
    }
    updateOverlay();
  }

  ctx.save();
  ctx.scale(canvas.width / WORLD.width, canvas.height / WORLD.height);
  render(ctx, state, dt);
  ctx.restore();

  requestAnimationFrame(frame);
}

updateOverlay();
requestAnimationFrame(frame);
