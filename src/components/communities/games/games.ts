/* Trois petits jeux en pixels. Sans joueur (`auto`), ils se jouent tout seuls et ne se perdent pas. */
export const W = 160;
export const H = 128;
/** Finesse de la toile : les dessins gardent leurs gros pixels, mais se déplacent par quarts de pixel. */
export const SCALE = 4;

type Ctx = CanvasRenderingContext2D;
export type Input = {left: boolean; right: boolean; action: boolean; /** Souris ou doigt, en pixels du jeu. */ x: number | null};
export type Game = {/** Pas de calcul par seconde. */ rate: number; step: (ctx: Ctx, input: Input) => void; score: number; lives: number; /** Sans joueur : déplacement et bouton du moment, pour animer la manette. */ demo: {dx: number; action: boolean}};

const BOT = ['..#..#..', '...##...', '.######.', '##.##.##', '########', '#.####.#', '#.#..#.#', '..#..#..'];
const SHIELD = ['####.####', '#########', '####.####', '###...###', '####.####', '.#######.', '..#####..', '....#....'];
const HERO = ['..####..', '..#..#..', '..####..', '.######.', '#.####.#', '..####..', '..#..#..', '.##..##.'];
const HERO_2 = ['..####..', '..#..#..', '..####..', '.######.', '#.####.#', '..####..', '.##..#..', '.....##.'];
const COLORS = ['#ff6b6b', '#ffab22', '#c77dff'];
const ROWS = ['#ff6b6b', '#ffab22', '#5fd38a', '#5fb8ff', '#c77dff'];

const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(max, n));

const snap = (n: number) => Math.round(n * SCALE) / SCALE;

const rect = (ctx: Ctx, color: string, x: number, y: number, w: number, h: number) => {
  ctx.fillStyle = color;
  ctx.fillRect(snap(x), snap(y), w, h);
};

const sprite = (ctx: Ctx, rows: string[], x: number, y: number, color: string) => {
  ctx.fillStyle = color;
  rows.forEach((row, j) => [...row].forEach((c, i) => c === '#' && ctx.fillRect(snap(x) + i, snap(y) + j, 1, 1)));
};

const sparks = (pace = 1) => {
  let list: {x: number; y: number; dx: number; dy: number; life: number; color: string}[] = [];
  return {
    add: (x: number, y: number, color: string) => {
      for (let i = 0; i < 8; i++) list.push({x, y, dx: Math.cos(i * 0.785) * 0.6, dy: Math.sin(i * 0.785) * 0.6, life: 24, color});
    },
    draw: (ctx: Ctx) => {
      list = list.filter((p) => (p.life -= pace) > 0);
      for (const p of list) rect(ctx, p.color, (p.x += p.dx * pace), (p.y += p.dy * pace), 2, 2);
    },
  };
};

/** Déplacement au clavier, à la manette ou vers le doigt. */
const move = (from: number, input: Input, size: number, speed: number) => {
  let to = from + (Number(input.right) - Number(input.left)) * speed;
  if (input.x !== null && !input.left && !input.right) to = from + clamp(input.x - size / 2 - from, -speed * 2, speed * 2);
  return clamp(to, 0, W - size);
};

/** Le casse-briques tourne à 120 pas par seconde : les vitesses, données pour 60, sont divisées par deux. */
export const breakout = (auto: boolean): Game => {
  const PACE = 0.5;
  const wall = () => Array.from({length: 40}, (_, i) => ({x: 6 + (i % 8) * 19, y: 16 + Math.floor(i / 8) * 8, c: ROWS[Math.floor(i / 8)]}));
  let bricks = wall();
  const boom = sparks(PACE);
  let [paddle, speed, wait] = [66, 1.35, 40];
  let push = 0;
  let ball = {x: 80, y: 90, dx: 0.6, dy: -1.2};
  const aim = (dx: number) => {
    ball.dx = clamp(dx, -speed * 0.85, speed * 0.85);
    ball.dy = -Math.sqrt(speed ** 2 - ball.dx ** 2);
  };
  const game: Game = {
    rate: 120,
    score: 0,
    lives: 3,
    demo: {dx: 0, action: false},
    step: (ctx, input) => {
      const before = paddle;
      if (auto) paddle += clamp(ball.x - 14 + Math.sin(ball.y / 9) * 8 - paddle, -2 * PACE, 2 * PACE);
      else if (input.x !== null) paddle = input.x - 14;
      else {
        // Aux flèches, un départ doux permet les petits ajustements.
        const way = Number(input.right) - Number(input.left);
        push = way && way * push >= 0 ? clamp(push + way * 0.25, -2.8, 2.8) : way * 0.9;
        paddle += push * PACE;
      }
      paddle = clamp(paddle, 0, W - 28);
      game.demo = {dx: (paddle - before) / PACE, action: wait > 0 && wait < 14};
      if (wait > 0) {
        wait -= PACE;
        ball.x = paddle + 13;
        ball.y = H - 14;
        if (wait === 0) aim(speed * (Math.random() - 0.5));
      } else {
        ball.x += ball.dx * PACE;
        ball.y += ball.dy * PACE;
      }
      if (ball.x < 0) ball.dx = Math.abs(ball.dx);
      if (ball.x > W - 3) ball.dx = -Math.abs(ball.dx);
      if (ball.y < 10) ball.dy = Math.abs(ball.dy);
      if (ball.dy > 0 && ball.y > H - 13 && ball.y < H - 6 && ball.x > paddle - 3 && ball.x < paddle + 28) aim(((ball.x + 1 - paddle - 14) / 14) * speed * 0.85);
      if (ball.y > H) {
        if (!auto) game.lives--;
        ball = {...ball, dy: -1};
        wait = 45;
      }
      const hit = bricks.find((b) => ball.x + 3 > b.x && ball.x < b.x + 17 && ball.y + 3 > b.y && ball.y < b.y + 6);
      if (hit) {
        bricks = bricks.filter((b) => b !== hit);
        const side = ball.x + 1.5 < hit.x || ball.x + 1.5 > hit.x + 17;
        if (side) ball.dx = ball.x < hit.x ? -Math.abs(ball.dx) : Math.abs(ball.dx);
        else ball.dy = ball.y + 1.5 < hit.y + 3 ? -Math.abs(ball.dy) : Math.abs(ball.dy);
        boom.add(ball.x, ball.y, hit.c);
        game.score += 10;
        if (!bricks.length) {
          bricks = wall();
          speed = Math.min(2.4, speed + 0.25);
          wait = 45;
        }
      }
      for (const b of bricks) rect(ctx, b.c, b.x, b.y, 17, 6);
      rect(ctx, '#8fa0ff', paddle, H - 10, 28, 4);
      rect(ctx, '#fff', ball.x, ball.y, 3, 3);
      boom.draw(ctx);
    },
  };
  return game;
};

export const invaders = (auto: boolean): Game => {
  const wave = () => Array.from({length: 24}, (_, i) => ({x: (i % 8) * 15, y: Math.floor(i / 8) * 13, row: Math.floor(i / 8)}));
  let bots = wave();
  const boom = sparks();
  let [ox, oy, dir, ship, t, level, cool, safe] = [8, 16, 1, 70, 0, 0, 0, 0];
  let shots: {x: number; y: number}[] = [];
  let bombs: {x: number; y: number}[] = [];
  const game: Game = {
    rate: 60,
    score: 0,
    lives: 3,
    demo: {dx: 0, action: false},
    step: (ctx, input) => {
      t++;
      const left = Math.min(...bots.map((b) => b.x));
      const right = Math.max(...bots.map((b) => b.x)) + 8;
      ox += dir * (0.16 + level * 0.05 + (24 - bots.length) * 0.012);
      if ((dir > 0 && ox + right > W - 2) || (dir < 0 && ox + left < 2)) {
        dir *= -1;
        oy += 4;
      }
      const before = ship;
      if (auto) {
        const target = bots[bots.length - 1 - (Math.floor(t / 80) % Math.min(6, bots.length))];
        ship = clamp(ship + clamp(ox + target.x + dir * 5 - ship, -1, 1), 0, W - 9);
      } else ship = move(ship, input, 9, 1.5);

      if (cool > 0) cool--;
      game.demo = {dx: ship - before, action: cool > 12};
      if (!cool && (auto || input.action || input.x !== null)) {
        shots.push({x: ship + 4, y: H - 20});
        cool = 22;
      }
      if (t % Math.max(28, 75 - level * 10) === 0) {
        const from = bots[Math.floor(Math.random() * bots.length)];
        bombs.push({x: ox + from.x + 4, y: oy + from.y + 8});
      }
      shots = shots.filter((s) => {
        s.y -= 2.4;
        const hit = [...bots].reverse().find((b) => s.x >= ox + b.x - 1 && s.x <= ox + b.x + 9 && s.y >= oy + b.y - 2 && s.y <= oy + b.y + 9);
        if (hit) {
          bots = bots.filter((b) => b !== hit);
          boom.add(s.x, s.y, COLORS[hit.row]);
          game.score += (3 - hit.row) * 10;
        }
        return !hit && s.y > 8;
      });
      if (safe > 0) safe--;
      bombs = bombs.filter((b) => {
        b.y += 0.8 + level * 0.08;
        const hit = !auto && !safe && b.y > H - 16 && b.y < H - 6 && b.x > ship - 1 && b.x < ship + 10;
        if (hit) {
          game.lives--;
          safe = 90;
          boom.add(ship + 4, H - 12, '#8fa0ff');
        }
        return !hit && b.y < H;
      });
      if (!bots.length) {
        bots = wave();
        level++;
        [ox, oy] = [8, 16];
      } else if (oy + Math.max(...bots.map((b) => b.y)) > H - 24) {
        if (auto) oy = 16;
        else game.lives = 0;
      }
      for (const b of bots) sprite(ctx, BOT, ox + b.x, oy + b.y, COLORS[b.row]);
      for (const s of shots) rect(ctx, '#fff', s.x, s.y, 1, 5);
      for (const b of bombs) rect(ctx, '#ff6b6b', b.x, b.y, 2, 3);
      if (safe % 12 < 7) sprite(ctx, SHIELD, ship, H - 14, '#8fa0ff');
      boom.draw(ctx);
    },
  };
  return game;
};

export const runner = (auto: boolean): Game => {
  const FLOOR = H - 26;
  const boom = sparks();
  let bots = [{x: 190, passed: false}];
  let coins: {x: number; y: number}[] = [{x: 250, y: 30}];
  let [y, dy, t, dist, safe, held] = [0, 0, 0, 0, 0, false];
  const game: Game = {
    rate: 60,
    score: 0,
    lives: 3,
    demo: {dx: 0, action: false},
    step: (ctx, input) => {
      t++;
      const speed = auto ? 1 : Math.min(2.3, 1.1 + t / 4200);
      dist += speed;
      rectCity(ctx, dist);
      const last = bots[bots.length - 1].x;
      if (last < W) bots.push({x: last + 66 * speed + 20 + Math.random() * 80, passed: false});
      const press = input.action || input.x !== null;
      const jump = auto ? bots.some((b) => b.x > 36 && b.x < 46) : press && !held;
      held = press;
      if (y === 0 && jump) dy = 2.35;
      y = Math.max(0, y + dy);
      game.demo = {dx: 0, action: dy > 1};
      dy = y > 0 ? dy - (press && dy > 0 ? 0.075 : 0.1) : 0;
      if (safe > 0) safe--;
      for (const b of bots) {
        b.x -= speed;
        if (!auto && !safe && b.x > 20 && b.x < 32 && y < 6) {
          game.lives--;
          safe = 90;
          boom.add(30, FLOOR - y + 4, '#fff');
        }
        if (!b.passed && b.x < 18) {
          b.passed = true;
          game.score += 10;
        }
        sprite(ctx, BOT, b.x, FLOOR, '#ff6b6b');
      }
      bots = bots.filter((b, i) => b.x > -10 || i === bots.length - 1);
      coins = coins.filter((c) => {
        c.x -= speed;
        const got = c.x > 20 && c.x < 36 && Math.abs(c.y - y - 4) < 9;
        if (got) {
          game.score += 25;
          boom.add(c.x, FLOOR + 8 - c.y, '#ffab22');
        }
        return !got && c.x > -6;
      });
      if (!coins.length) coins.push({x: W + 20 + Math.random() * 90, y: 18 + Math.random() * 16});
      for (const c of coins) rect(ctx, '#ffab22', c.x, FLOOR + 8 - c.y, 4, 4);
      if (safe % 12 < 7) sprite(ctx, y > 0 || t % 16 < 8 ? HERO : HERO_2, 26, FLOOR - y, '#fff');
      boom.draw(ctx);
    },
  };
  const rectCity = (ctx: Ctx, d: number) => {
    for (let i = 0; i < 6; i++) rect(ctx, '#2c3580', W - ((d * 0.25 + i * 34) % (W + 30)), 70 - (i % 3) * 14, 22, FLOOR - 62 + (i % 3) * 14);
    rect(ctx, '#5fd38a', 0, FLOOR + 8, W, 2);
    for (let i = 0; i < 10; i++) rect(ctx, '#2f7a52', W - ((d + i * 18) % (W + 18)), FLOOR + 13 + (i % 2) * 5, 8, 2);
  };
  return game;
};
