import { GameState, WORLD, Pipe } from "./engine";

// Draws the current game state onto a 2D canvas context using the logical
// WORLD coordinate space. Scaling to the real device pixels is handled by the
// caller via a transform, so everything here uses WORLD units.

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
}

const particles: Particle[] = [];

export function spawnFlapBurst(y: number): void {
  for (let i = 0; i < 6; i++) {
    particles.push({
      x: WORLD.birdX - WORLD.birdRadius,
      y,
      vx: -60 - Math.random() * 80,
      vy: -30 + Math.random() * 60,
      life: 0.5,
    });
  }
}

function drawBackground(ctx: CanvasRenderingContext2D, t: number): void {
  const sky = ctx.createLinearGradient(0, 0, 0, WORLD.height);
  sky.addColorStop(0, "#4ec0ff");
  sky.addColorStop(1, "#bff0ff");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, WORLD.width, WORLD.height);

  // Parallax clouds.
  ctx.fillStyle = "rgba(255,255,255,0.85)";
  for (let i = 0; i < 3; i++) {
    const cx = (WORLD.width + 120) * ((i / 3 + (t * 0.02) % 1) % 1) - 60;
    const cy = 90 + i * 70;
    cloud(ctx, cx, cy, 34);
  }
}

function cloud(ctx: CanvasRenderingContext2D, x: number, y: number, r: number): void {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.arc(x + r, y + 6, r * 0.8, 0, Math.PI * 2);
  ctx.arc(x - r, y + 8, r * 0.7, 0, Math.PI * 2);
  ctx.fill();
}

function drawPipe(ctx: CanvasRenderingContext2D, pipe: Pipe): void {
  const gapTop = pipe.gapY - WORLD.pipeGap / 2;
  const gapBottom = pipe.gapY + WORLD.pipeGap / 2;
  const floorY = WORLD.height - WORLD.groundHeight;

  const grad = ctx.createLinearGradient(pipe.x, 0, pipe.x + WORLD.pipeWidth, 0);
  grad.addColorStop(0, "#3aa93a");
  grad.addColorStop(0.5, "#67d267");
  grad.addColorStop(1, "#2f8f2f");
  ctx.fillStyle = grad;
  ctx.strokeStyle = "#1f5f1f";
  ctx.lineWidth = 3;

  // Top pipe.
  ctx.fillRect(pipe.x, 0, WORLD.pipeWidth, gapTop);
  ctx.strokeRect(pipe.x, 0, WORLD.pipeWidth, gapTop);
  ctx.fillRect(pipe.x - 4, gapTop - 22, WORLD.pipeWidth + 8, 22);
  ctx.strokeRect(pipe.x - 4, gapTop - 22, WORLD.pipeWidth + 8, 22);

  // Bottom pipe.
  ctx.fillRect(pipe.x, gapBottom, WORLD.pipeWidth, floorY - gapBottom);
  ctx.strokeRect(pipe.x, gapBottom, WORLD.pipeWidth, floorY - gapBottom);
  ctx.fillRect(pipe.x - 4, gapBottom, WORLD.pipeWidth + 8, 22);
  ctx.strokeRect(pipe.x - 4, gapBottom, WORLD.pipeWidth + 8, 22);
}

function drawGround(ctx: CanvasRenderingContext2D, t: number): void {
  const y = WORLD.height - WORLD.groundHeight;
  ctx.fillStyle = "#d9b978";
  ctx.fillRect(0, y, WORLD.width, WORLD.groundHeight);
  ctx.fillStyle = "#5bbf4a";
  ctx.fillRect(0, y, WORLD.width, 14);
  ctx.fillStyle = "#489a3a";
  const step = 24;
  const offset = -((t * WORLD.pipeSpeed) % step);
  for (let x = offset; x < WORLD.width; x += step) {
    ctx.fillRect(x, y + 14, 12, 6);
  }
}

function drawBird(ctx: CanvasRenderingContext2D, state: GameState): void {
  ctx.save();
  ctx.translate(WORLD.birdX, state.birdY);
  ctx.rotate(state.rotation);

  ctx.fillStyle = "#ffd23f";
  ctx.strokeStyle = "#c98a00";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(0, 0, WORLD.birdRadius, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Wing.
  ctx.fillStyle = "#ffe58a";
  ctx.beginPath();
  ctx.ellipse(-4, 2, 9, 6, 0, 0, Math.PI * 2);
  ctx.fill();

  // Eye + beak.
  ctx.fillStyle = "#fff";
  ctx.beginPath();
  ctx.arc(7, -5, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#222";
  ctx.beginPath();
  ctx.arc(9, -5, 2.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#ff8c2b";
  ctx.beginPath();
  ctx.moveTo(14, -2);
  ctx.lineTo(24, 1);
  ctx.lineTo(14, 4);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function updateParticles(ctx: CanvasRenderingContext2D, dt: number): void {
  ctx.fillStyle = "rgba(255,255,255,0.8)";
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.life -= dt;
    if (p.life <= 0) {
      particles.splice(i, 1);
      continue;
    }
    ctx.globalAlpha = Math.max(0, p.life * 2);
    ctx.beginPath();
    ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

export function render(ctx: CanvasRenderingContext2D, state: GameState, dt: number): void {
  drawBackground(ctx, state.elapsed);
  for (const pipe of state.pipes) drawPipe(ctx, pipe);
  updateParticles(ctx, dt);
  drawGround(ctx, state.elapsed);
  drawBird(ctx, state);
}
