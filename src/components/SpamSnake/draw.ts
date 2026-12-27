import {COLS, DIRECTIONS, ROWS, type SnakeSim} from './sim';

/** Dessine la partie. `now` anime le spam, `deadFor` fait clignoter le serpent perdu. */
export function draw(g: CanvasRenderingContext2D, cell: number, sim: SnakeSim, now: number, deadFor?: number): void {
  const round = (x: number, y: number, w: number, h: number, r: number) => {
    g.beginPath();
    g.roundRect(x, y, w, h, r);
    g.fill();
  };
  g.fillStyle = '#121317';
  g.fillRect(0, 0, COLS * cell, ROWS * cell);
  g.fillStyle = 'rgba(255, 255, 255, .035)';
  for (let x = 1; x < COLS; x++) g.fillRect(x * cell, 0, 1, ROWS * cell);
  for (let y = 1; y < ROWS; y++) g.fillRect(0, y * cell, COLS * cell, 1);

  // Le spam : une bulle de message avec un point d'exclamation.
  const size = cell * 0.72 * (1 + Math.sin(now / 180) * 0.06);
  const fx = sim.food.x * cell + (cell - size) / 2;
  const fy = sim.food.y * cell + (cell - size) / 2 - cell * 0.04;
  g.fillStyle = '#f0b232';
  round(fx, fy, size, size * 0.8, size * 0.22);
  g.beginPath();
  g.moveTo(fx + size * 0.22, fy + size * 0.76);
  g.lineTo(fx + size * 0.18, fy + size * 0.98);
  g.lineTo(fx + size * 0.45, fy + size * 0.78);
  g.fill();
  g.fillStyle = '#121317';
  g.fillRect(fx + size * 0.46, fy + size * 0.16, size * 0.09, size * 0.32);
  g.fillRect(fx + size * 0.46, fy + size * 0.54, size * 0.09, size * 0.09);

  const flash = deadFor !== undefined && deadFor < 540 && Math.floor(deadFor / 90) % 2 === 0;
  sim.body.forEach((p, i) => {
    const fade = 1 - i / (sim.body.length + 6);
    const inset = i === 0 ? 1 : 2;
    g.fillStyle = flash ? '#fff' : i === 0 ? '#e36f6f' : `rgba(211, 95, 95, ${0.45 + fade * 0.55})`;
    round(p.x * cell + inset, p.y * cell + inset, cell - inset * 2, cell - inset * 2, cell * 0.28);
  });

  const way = DIRECTIONS[sim.direction];
  const cx = (sim.body[0].x + 0.5) * cell;
  const cy = (sim.body[0].y + 0.5) * cell;
  g.fillStyle = '#121317';
  for (const s of [-1, 1]) {
    g.beginPath();
    g.arc(cx + (way.x * 0.16 - way.y * s * 0.18) * cell, cy + (way.y * 0.16 + way.x * s * 0.18) * cell, cell * 0.07, 0, Math.PI * 2);
    g.fill();
  }
}
