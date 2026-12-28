/* Petit monde en blocs, dessiné au pixel : aucune texture du jeu, tout est généré ici. */

export const B = 16;
export const COLS = 16;
export const ROWS = 11;
export const W = B * COLS;
export const H = B * ROWS;
const GROUND = 7 * B;
/** La porte : les joueurs entrent, les creepers explosent devant. */
const DOOR = 11 * B;
const DAY = 60;

/* L feuilles, T tronc, S pierre taillée, g herbe, d terre, s pierre, c charbon, o or, D diamant, e émeraude. */
const MAP = [
  '................',
  '................',
  '.LLL.......S.S.S',
  'LLLLL......SSSSS',
  'LLLLL......Sbbbb',
  '..T........xbGbb',
  '..T........xbbbC',
  'ggggggggggggSSSS',
  'dddddddddddddddd',
  'sscsddsssosscsss',
  'sDsssscssssesDss',
];
const HARD: Record<string, number> = {L: 0.15, g: 0.35, d: 0.35, T: 0.5, s: 0.6, c: 0.7, o: 0.8, D: 0.9, e: 0.9};
/** Ce que donne chaque bloc, dans l'ordre de la barre d'objets. */
export const ITEMS = ['d', 'T', 's', 'c', 'o', 'e', 'D'] as const;
export type Item = (typeof ITEMS)[number];
export type Signal = {type: 'loot'; item: Item} | {type: 'boom'} | {type: 'joined'} | {type: 'dog'};

const hash = (n: number) => {
  const x = Math.sin(n * 127.1) * 43758.5453;
  return x - Math.floor(x);
};

type Paint = (ctx: CanvasRenderingContext2D) => void;
function tile(colors: string[], seed: number, extra?: Paint) {
  const c = document.createElement('canvas');
  c.width = c.height = B;
  const ctx = c.getContext('2d')!;
  for (let i = 0; i < B * B; i++) {
    ctx.fillStyle = colors[Math.floor(hash(i + seed * 977) * colors.length)];
    ctx.fillRect(i % B, Math.floor(i / B), 1, 1);
  }
  extra?.(ctx);
  return c;
}
const rects = (color: string, ...list: [number, number, number, number][]): Paint => (ctx) => {
  ctx.fillStyle = color;
  for (const r of list) ctx.fillRect(...r);
};
const all = (...paints: Paint[]): Paint => (ctx) => paints.forEach((p) => p(ctx));

const STONE = ['#7d7d80', '#747478', '#868689', '#7d7d80'];
const DIRT = ['#86603f', '#79553a', '#93694a', '#6b4a31'];
const ore = (light: string, dark: string) => all(
  rects(dark, [3, 3, 3, 2], [10, 2, 3, 3], [6, 8, 4, 2], [2, 11, 3, 3], [11, 11, 3, 2]),
  rects(light, [3, 3, 2, 1], [10, 2, 2, 2], [6, 8, 2, 1], [2, 11, 2, 2], [11, 11, 2, 1]),
);

export function makeTiles(): Record<string, HTMLCanvasElement> {
  const grass: Paint = (ctx) => {
    for (let x = 0; x < B; x++) {
      const drop = 3 + Math.floor(hash(x + 5) * 3);
      for (let y = 0; y < drop; y++) {
        ctx.fillStyle = ['#6fae45', '#629d3b', '#7cbd50'][Math.floor(hash(x * 7 + y * 31) * 3)];
        ctx.fillRect(x, y, 1, 1);
      }
    }
  };
  const planks = rects('#553b22', [0, 3, 16, 1], [0, 7, 16, 1], [0, 11, 16, 1], [0, 15, 16, 1], [4, 0, 1, 3], [11, 4, 1, 3], [6, 8, 1, 3], [13, 12, 1, 3]);
  return {
    g: tile(DIRT, 1, grass),
    d: tile(DIRT, 2),
    s: tile(STONE, 3),
    c: tile(STONE, 4, ore('#4a4a4e', '#232326')),
    o: tile(STONE, 5, ore('#fff08a', '#e8b730')),
    D: tile(STONE, 6, ore('#c9fffa', '#43d9cf')),
    e: tile(STONE, 7, ore('#9dffb8', '#1fb655')),
    L: tile(['#3f7d2c', '#356b25', '#4a8d35', '#2c5c1f'], 8),
    T: tile(['#6b5033', '#5f462c', '#76593a'], 9, rects('#4b3722', [2, 0, 1, 16], [7, 0, 1, 16], [12, 0, 1, 16])),
    S: tile(['#8b8b90', '#828287', '#929297'], 10, all(rects('#5d5d63', [0, 7, 16, 1], [0, 15, 16, 1], [7, 0, 1, 7], [15, 8, 1, 7]), rects('#a5a5aa', [0, 0, 7, 1], [8, 0, 8, 1], [0, 8, 15, 1]))),
    b: tile(['#8a6a40', '#80613a', '#937247'], 11, all(planks, rects('rgb(0 0 0 / 38%)', [0, 0, 16, 16]))),
    G: tile(['#8a6a40', '#80613a'], 11, all(rects('#5b4326', [0, 0, 16, 16]), rects('#8fd0ff', [2, 2, 12, 12]), rects('#d8f1ff', [3, 9, 2, 2], [5, 7, 2, 2], [7, 5, 2, 2]), rects('#5b4326', [7, 2, 1, 12], [2, 7, 12, 1]))),
    C: tile(['#8a6a40'], 12, all(rects('#5a4022', [0, 0, 16, 16]), rects('#80613a', [0, 0, 16, 2]), rects('#1d1409', [1, 2, 14, 14]), rects('#b3782c', [2, 3, 12, 4], [2, 8, 12, 7]), rects('#e9e9ee', [7, 6, 2, 4]))),
  };
}

type Look = {skin: string; hair: string; shirt: string; pants: string};
const LOOKS: Look[] = [
  {skin: '#c58c67', hair: '#3a2415', shirt: '#22a7a7', pants: '#3a3f9e'},
  {skin: '#f0c39b', hair: '#c9762b', shirt: '#6fa552', pants: '#6b4a31'},
  {skin: '#8a5a3c', hair: '#17110d', shirt: '#d35f5f', pants: '#2c3150'},
  {skin: '#e8b48c', hair: '#f0d264', shirt: '#a561a3', pants: '#343a4a'},
];
type Walker = {x: number; y: number; vy: number; look: Look | null; phase: number; fuse: number};
type Bit = {x: number; y: number; vx: number; vy: number; life: number; color: string; size: number; float?: boolean};

export class MineWorld {
  tiles = makeTiles();
  grid = MAP.map((row) => row.split(''));
  walkers: Walker[] = [];
  bits: Bit[] = [];
  gone: {c: number; r: number; at: number}[] = [];
  dig: {c: number; r: number; done: number} | null = null;
  hover: {c: number; r: number} | null = null;
  t = 0;
  next = 0;
  count = 0;
  open = 0;
  love = 0;
  flag = new Image();

  constructor(private emit: (s: Signal) => void) {
    this.flag.src = '/img/rp-mark.svg';
    for (let i = 0; i < 260; i++) this.step(1 / 30);
  }

  solid(c: number, r: number) {
    const b = this.grid[r]?.[c];
    return b !== undefined && !'.bGCxLT'.includes(b);
  }

  floor(x: number) {
    const c = Math.max(0, Math.min(COLS - 1, Math.floor(x / B)));
    return this.solid(c, 7) ? GROUND : GROUND + B;
  }

  /** Commence à casser le bloc visé. Renvoie faux s'il n'y a rien à faire. */
  hit(x: number, y: number) {
    if (Math.abs(x - 152) < 12 && y > GROUND - 14 && y < GROUND) {
      this.love = 1.4;
      for (let i = 0; i < 5; i++) this.bits.push({x: 146 + i * 4, y: 98 - (i % 2) * 5, vx: 0, vy: -14 - i * 2, life: 1.2, color: '#ff3b4e', size: 3, float: true});
      this.emit({type: 'dog'});
      return true;
    }
    const c = Math.floor(x / B);
    const r = Math.floor(y / B);
    if (!this.can(c, r)) return false;
    if (this.dig?.c !== c || this.dig.r !== r) this.dig = {c, r, done: 0};
    return true;
  }

  can(c: number, r: number) {
    return this.grid[r]?.[c] in HARD;
  }

  burst(x: number, y: number, colors: string[], n: number, force: number) {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const v = force * (0.3 + Math.random());
      this.bits.push({x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - force * 0.6, life: 0.5 + Math.random() * 0.5, color: colors[i % colors.length], size: 1 + (i % 3)});
    }
  }

  step(dt: number) {
    this.t += dt;
    this.next -= dt;
    if (this.next <= 0) {
      const creeper = this.count % 5 === 2 || this.count % 5 === 3;
      this.walkers.push({x: -10, y: GROUND, vy: 0, look: creeper ? null : LOOKS[this.count % LOOKS.length], phase: this.count, fuse: 0});
      this.count++;
      this.next = creeper ? 1.1 : 2.6;
    }
    let wanted = 0;
    this.walkers = this.walkers.filter((w) => {
      const floor = this.floor(w.x);
      w.vy += 420 * dt;
      w.y = Math.min(floor, w.y + w.vy * dt);
      if (w.y === floor) w.vy = 0;
      if (!w.look && w.x >= DOOR - 14) {
        w.fuse += dt;
        if (w.fuse < 1) return true;
        this.burst(w.x, w.y - 12, ['#ffffff', '#d9d9de', '#5fae45', '#9a9aa2'], 34, 70);
        this.emit({type: 'boom'});
        return false;
      }
      const ahead = this.floor(w.x + 6);
      if (ahead < w.y - 1 && w.vy === 0) w.vy = -130;
      if (ahead >= w.y - 1) w.x += (w.look ? 25 : 21) * dt;
      if (w.look && w.x > DOOR - 26 && w.x < DOOR + 18) wanted = 1;
      if (w.look && w.x - 25 * dt < DOOR + 6 && w.x >= DOOR + 6) this.emit({type: 'joined'});
      return w.x < W + 12;
    });
    this.open += (wanted - this.open) * Math.min(1, dt * 9);
    this.love = Math.max(0, this.love - dt);
    for (const b of this.bits) {
      b.life -= dt;
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      if (!b.float) b.vy += 190 * dt;
    }
    this.bits = this.bits.filter((b) => b.life > 0);
    if (this.dig) {
      const {c, r} = this.dig;
      const block = this.grid[r][c];
      this.dig.done += dt / HARD[block];
      if (Math.random() < 0.3) this.burst(c * B + 8, r * B + 8, this.shades(block), 1, 26);
      if (this.dig.done >= 1) {
        this.dig = null;
        this.gone.push({c, r, at: this.t + 7});
        this.grid[r][c] = '.';
        this.burst(c * B + 8, r * B + 8, this.shades(block), 14, 40);
        if (block !== 'L') this.emit({type: 'loot', item: (block === 'g' ? 'd' : block) as Item});
      }
    }
    this.gone = this.gone.filter(({c, r, at}) => {
      if (this.t < at || this.walkers.some((w) => Math.abs(w.x - c * B - 8) < 14 && w.y > r * B)) return true;
      this.grid[r][c] = MAP[r][c];
      return false;
    });
  }

  shades(block: string) {
    return {g: ['#6fae45', '#86603f'], d: DIRT, L: ['#3f7d2c', '#4a8d35'], T: ['#6b5033'], o: ['#e8b730', '#7d7d80'], D: ['#43d9cf', '#7d7d80'], e: ['#1fb655', '#7d7d80'], c: ['#232326', '#7d7d80']}[block] ?? STONE;
  }

  draw(ctx: CanvasRenderingContext2D, k: number) {
    ctx.setTransform(k, 0, 0, k, 0, 0);
    ctx.imageSmoothingEnabled = false;
    /* 0 en plein jour, 1 au milieu de la nuit. */
    const turn = ((this.t + 12) % DAY) / DAY;
    const night = Math.max(0, Math.min(1, 0.5 - Math.sin(turn * Math.PI * 2) * 1.7));
    const mix = (a: number[], b: number[]) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * night)).join(' ')})`;
    const sky = ctx.createLinearGradient(0, 0, 0, GROUND);
    sky.addColorStop(0, mix([112, 164, 255], [8, 10, 32]));
    sky.addColorStop(1, mix([186, 215, 255], [38, 36, 78]));
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, H);
    ctx.globalAlpha = night;
    ctx.fillStyle = '#fff';
    for (let i = 0; i < 44; i++) ctx.fillRect(Math.floor(hash(i) * W), Math.floor(hash(i + 90) * 84), 1, 1);
    ctx.globalAlpha = 1;
    /* Soleil et lune carrés, chacun sa moitié du cycle. */
    const half = (turn * 2) % 1;
    const day = turn < 0.5;
    const sx = Math.round(half * (W + 20) - 20);
    const sy = Math.round(58 - Math.sin(half * Math.PI) * 48);
    ctx.fillStyle = day ? 'rgb(255 244 170 / 35%)' : 'rgb(220 226 255 / 14%)';
    ctx.fillRect(sx - 4, sy - 4, 26, 26);
    ctx.fillStyle = day ? '#fff4a8' : '#e4e8f5';
    ctx.fillRect(sx, sy, 18, 18);
    if (!day) {
      ctx.fillStyle = '#c2c8dc';
      ctx.fillRect(sx + 3, sy + 4, 4, 4);
      ctx.fillRect(sx + 11, sy + 10, 3, 3);
    }
    ctx.fillStyle = `rgb(255 255 255 / ${0.75 - night * 0.6})`;
    for (const [cx, cy, cw] of [[20, 18, 40], [120, 30, 54], [210, 12, 34]]) {
      const x = Math.floor((cx + this.t * 2.2) % (W + 60)) - 60;
      ctx.fillRect(x, cy, cw, 6);
      ctx.fillRect(x + 8, cy - 4, cw - 18, 4);
    }

    /* Le fond des trous est sombre, comme une grotte. */
    ctx.fillStyle = '#2a2020';
    ctx.fillRect(0, GROUND + 3, W, H);
    const back = (r: number, c: number) => {
      const b = this.grid[r][c];
      if (b === '.' || b === 'x' || !this.tiles[b]) {
        if (r === 7 && b === '.') {
          ctx.fillStyle = mix([150, 190, 240], [30, 30, 66]);
          ctx.fillRect(c * B, r * B, B, B);
        }
        return;
      }
      ctx.drawImage(this.tiles[b], c * B, r * B);
    };
    for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) if ('bGCLT.'.includes(this.grid[r][c])) back(r, c);
    ctx.fillStyle = '#6b4f2c';
    ctx.fillRect(DOOR, 5 * B, B, 2 * B);
    ctx.fillStyle = 'rgb(0 0 0 / 45%)';
    ctx.fillRect(DOOR, 5 * B, B, 2 * B);

    /* Bannière sur le mur du fond et drapeau en haut de la tour. */
    const wave = Math.sin(this.t * 3);
    ctx.fillStyle = '#5a4022';
    ctx.fillRect(12 * B + 7, 4, 2, 2 * B + 12);
    ctx.fillStyle = '#f4f1f7';
    for (let i = 0; i < 24; i++) ctx.fillRect(12 * B + 9 + i, 5 + Math.round(Math.sin(this.t * 4 - i * 0.4) * (i / 14)), 1, 17);
    if (this.flag.complete && this.flag.naturalWidth) {
      ctx.imageSmoothingEnabled = true;
      ctx.drawImage(this.flag, 12 * B + 14, 7 + Math.round(wave * 0.6), 13, 13);
      ctx.imageSmoothingEnabled = false;
    }

    for (const w of this.walkers) w.look ? this.player(ctx, w, w.look) : this.creeper(ctx, w);
    this.dog(ctx);
    for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) if (!'bGCLT.x'.includes(this.grid[r][c])) back(r, c);

    /* La porte s'écrase contre le montant quand elle s'ouvre. */
    const dw = Math.round(3 + this.open * 10);
    ctx.fillStyle = '#c9ccd4';
    ctx.fillRect(DOOR, 5 * B, dw, 2 * B);
    ctx.fillStyle = '#8f939e';
    ctx.fillRect(DOOR + dw - 1, 5 * B, 1, 2 * B);
    ctx.fillRect(DOOR, 6 * B, dw, 1);
    if (this.open > 0.5) {
      ctx.fillStyle = '#5b5f69';
      ctx.fillRect(DOOR + 2, 5 * B + 4, 3, 5);
      ctx.fillRect(DOOR + 7, 5 * B + 4, 3, 5);
    }

    /* Torches */
    for (const [x, y] of [[DOOR - 5, 4 * B + 2], [13 * B - 6, 4 * B + 6]]) {
      ctx.fillStyle = '#6b4a2a';
      ctx.fillRect(x, y + 3, 2, 8);
      ctx.fillStyle = '#ffd75a';
      ctx.fillRect(x, y + Math.round(hash(Math.floor(this.t * 8)) ), 2, 3);
    }

    for (const b of this.bits) {
      ctx.globalAlpha = Math.min(1, b.life * 2.5);
      ctx.fillStyle = b.color;
      if (b.float) {
        const x = Math.round(b.x);
        const y = Math.round(b.y);
        ctx.fillRect(x, y, 2, 2);
        ctx.fillRect(x + 3, y, 2, 2);
        ctx.fillRect(x, y + 1, 5, 2);
        ctx.fillRect(x + 1, y + 3, 3, 1);
        ctx.fillRect(x + 2, y + 4, 1, 1);
      } else ctx.fillRect(Math.round(b.x), Math.round(b.y), b.size, b.size);
    }
    ctx.globalAlpha = 1;

    /* Nuit, percée par la lumière des torches. */
    if (night > 0.02) {
      ctx.fillStyle = `rgb(6 8 34 / ${night * 0.42})`;
      ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'lighter';
      for (const [x, y, s] of [[DOOR - 4, 68, 54], [13 * B - 5, 74, 58]]) {
        const glow = ctx.createRadialGradient(x, y, 2, x, y, s);
        glow.addColorStop(0, `rgb(255 170 70 / ${night * 0.5})`);
        glow.addColorStop(1, 'rgb(255 140 40 / 0)');
        ctx.fillStyle = glow;
        ctx.fillRect(x - s, y - s, s * 2, s * 2);
      }
      ctx.globalCompositeOperation = 'source-over';
    }

    const aim = this.dig ?? this.hover;
    if (aim && this.can(aim.c, aim.r)) {
      const x = aim.c * B;
      const y = aim.r * B;
      if (this.dig) {
        ctx.fillStyle = 'rgb(0 0 0 / 62%)';
        const cracks = Math.floor(this.dig.done * 26);
        for (let i = 0; i < cracks; i++) {
          const a = (i % 5) * 1.257 + 0.4;
          const d = 1 + Math.floor(i / 5) * 1.5;
          ctx.fillRect(Math.round(x + 7 + Math.cos(a + d * 0.12) * d), Math.round(y + 7 + Math.sin(a + d * 0.12) * d), 2, 1);
        }
      }
      ctx.strokeStyle = 'rgb(0 0 0 / 75%)';
      ctx.lineWidth = 0.7;
      ctx.strokeRect(x + 0.35, y + 0.35, B - 0.7, B - 0.7);
    }
  }

  limb(ctx: CanvasRenderingContext2D, x: number, y: number, angle: number, w: number, h: number, color: string, tip?: string) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.fillStyle = color;
    ctx.fillRect(-w / 2, 0, w, h);
    if (tip) {
      ctx.fillStyle = tip;
      ctx.fillRect(-w / 2, h * 0.38, w, h * 0.62);
    }
    ctx.restore();
  }

  /* De profil, 28 pixels de haut. */
  player(ctx: CanvasRenderingContext2D, w: Walker, {skin, hair, shirt, pants}: Look) {
    const s = Math.sin(this.t * 9 + w.phase) * 0.62;
    const x = Math.round(w.x);
    const y = Math.round(w.y);
    this.limb(ctx, x, y - 10, -s, 4, 10, pants, undefined);
    this.limb(ctx, x, y - 19, s, 3, 10, shirt, skin);
    this.limb(ctx, x, y - 10, s, 4, 10, pants, undefined);
    ctx.fillStyle = shirt;
    ctx.fillRect(x - 2, y - 20, 4, 11);
    ctx.fillStyle = skin;
    ctx.fillRect(x - 4, y - 28, 8, 8);
    ctx.fillStyle = hair;
    ctx.fillRect(x - 4, y - 28, 8, 3);
    ctx.fillRect(x - 4, y - 28, 3, 6);
    ctx.fillStyle = '#fff';
    ctx.fillRect(x + 1, y - 24, 2, 1);
    ctx.fillStyle = '#2b2f6b';
    ctx.fillRect(x + 2, y - 24, 1, 1);
    this.limb(ctx, x, y - 19, -s, 3, 10, shirt, skin);
  }

  creeper(ctx: CanvasRenderingContext2D, w: Walker) {
    const puff = 1 + w.fuse * 0.22;
    const white = w.fuse > 0 && Math.floor(w.fuse * 9) % 2 === 1;
    const s = w.fuse ? 0 : Math.sin(this.t * 8 + w.phase) * 0.5;
    ctx.save();
    ctx.translate(Math.round(w.x), Math.round(w.y));
    ctx.scale(puff, puff);
    const skin = (x: number, y: number, a: number, b: number, seed: number) => {
      for (let i = 0; i < a * b; i++) {
        ctx.fillStyle = white ? '#fff' : ['#5fae45', '#4c9636', '#77c25c', '#3f8130'][Math.floor(hash(i + seed) * 4)];
        ctx.fillRect(x + (i % a), y + Math.floor(i / a), 1, 1);
      }
    };
    this.limb(ctx, -3, -6, s, 4, 6, white ? '#fff' : '#3f8130');
    this.limb(ctx, 3, -6, -s, 4, 6, white ? '#fff' : '#4c9636');
    skin(-2, -17, 5, 12, 3);
    skin(-4, -25, 8, 8, 40);
    if (!white) {
      ctx.fillStyle = '#0c160a';
      ctx.fillRect(-2, -23, 2, 2);
      ctx.fillRect(2, -23, 2, 2);
      ctx.fillRect(0, -21, 2, 3);
      ctx.fillRect(-1, -20, 1, 3);
      ctx.fillRect(2, -20, 1, 3);
    }
    ctx.restore();
  }

  /* Le chien de garde, collier rouge RaidProtect. */
  dog(ctx: CanvasRenderingContext2D) {
    const y = GROUND;
    const hop = this.love > 0 ? Math.round(Math.abs(Math.sin(this.t * 12)) * 4) : 0;
    const alert = this.walkers.some((w) => !w.look && w.x > 100);
    const x = 146;
    const o = y - hop;
    ctx.fillStyle = '#cfcbc6';
    ctx.fillRect(x, o - 8, 10, 5);
    ctx.fillStyle = '#b5b0aa';
    ctx.fillRect(x, o - 3, 2, 3);
    ctx.fillRect(x + 7, o - 3, 2, 3);
    ctx.fillStyle = '#e4e1dd';
    ctx.fillRect(x - 5, o - 12, 6, 6);
    ctx.fillRect(x - 7, o - 9, 2, 3);
    ctx.fillStyle = '#8c8780';
    ctx.fillRect(x - 4, o - 14, 2, 2);
    ctx.fillRect(x - 1, o - 14, 2, 2);
    ctx.fillStyle = '#1c1a18';
    ctx.fillRect(x - 7, o - 9, 1, 1);
    ctx.fillStyle = alert ? '#e0303c' : '#1c1a18';
    ctx.fillRect(x - 4, o - 10, 1, 1);
    ctx.fillStyle = '#d3303c';
    ctx.fillRect(x, o - 9, 2, 6);
    ctx.fillStyle = '#b5b0aa';
    ctx.fillRect(x + 10, o - 9 + Math.round(Math.sin(this.t * (this.love ? 24 : 7))), 4, 2);
  }
}
