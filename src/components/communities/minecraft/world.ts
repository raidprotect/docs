/* Petit monde en blocs, dessiné au pixel : aucune texture du jeu, tout est généré ici. */

export const B = 16;
export const COLS = 16;
export const ROWS = 11;
export const W = B * COLS;
export const H = B * ROWS;
/** Tout le sous-sol, dont on ne voit que ROWS rangées à la fois. */
const DEPTH = 38;
const GROUND = 7 * B;
/** La porte : les joueurs entrent, les creepers explosent devant. */
const DOOR = 11 * B;
const DAY = 60;

/* L feuilles de cerisier, T tronc, S brique, g herbe, d terre, s pierre, u cuivre, o or, p deepslate, D diamant,
 * k bedrock, V lave, K coffre du fond. */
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
  'dsssuusddsossssu',
  'ssossssuusssosss',
];
const CAVES = [[4, 14, 3, 1.3], [11, 18, 3.2, 1.4], [5, 23, 3.4, 1.5], [12, 28, 3, 1.3]];
const HARD: Record<string, number> = {L: 0.15, g: 0.35, d: 0.35, T: 0.5, s: 0.6, u: 0.7, o: 0.8, p: 0.7, D: 0.9};
const FILES: Record<string, string> = {L: 'leaves', T: 'log', S: 'bricks', g: 'grass', d: 'dirt', s: 'stone', u: 'copper', o: 'gold', p: 'deepslate', D: 'diamond', b: 'planks', k: 'bedrock'};
export const texture = (block: string) => `/img/communities/blocks/${FILES[block]}.png`;
/** Ce que donne chaque bloc, dans l'ordre de la barre d'objets. */
export const ITEMS = ['d', 'T', 's', 'p', 'u', 'o', 'D'] as const;
export type Item = (typeof ITEMS)[number];
/** Un minerai donne sa gemme ou son métal brut, les autres blocs se donnent eux-mêmes. */
const DROPS: Partial<Record<Item, string>> = {D: 'item-diamond', o: 'item-gold', u: 'item-copper'};
export const icon = (item: Item) => (DROPS[item] ? `/img/communities/blocks/${DROPS[item]}.png` : texture(item));
export type Signal = {type: 'loot'; item: Item} | {type: 'boom'} | {type: 'joined'} | {type: 'dog'} | {type: 'chest'} | {type: 'view'; up: boolean; down: boolean};

const hash = (n: number) => {
  const x = Math.sin(n * 127.1) * 43758.5453;
  return x - Math.floor(x);
};

/** La surface écrite à la main, puis la pierre, la deepslate, et une salle au trésor posée sur la bedrock. */
function dig(): string[][] {
  const grid = MAP.map((row) => row.split(''));
  for (let r = MAP.length; r < DEPTH; r++) {
    grid.push(Array.from({length: COLS}, (_, c) => {
      if (r === DEPTH - 1) return 'k';
      if (r > DEPTH - 5 && c > 2 && c < 13) return r < DEPTH - 2 ? '.' : c === 8 ? 'K' : c < 5 || c > 11 ? 'V' : '.';
      if (CAVES.some(([x, y, w, h]) => ((c - x) / w) ** 2 + ((r - y) / h) ** 2 < 1)) return '.';
      const luck = hash(r * 31 + c * 7.3);
      if (r > 19 || (r === 19 && c % 3 > 0)) return luck < 0.1 ? 'D' : luck < 0.15 ? 'o' : 'p';
      return luck < 0.1 ? 'u' : luck < 0.17 ? 'o' : 's';
    }));
  }
  return grid;
}

function loadTiles(): Record<string, HTMLImageElement> {
  return Object.fromEntries(Object.keys(FILES).map((block) => {
    const image = new Image();
    image.src = texture(block);
    return [block, image];
  }));
}

/* Ce que le fond de la maison ajoute aux planches. */
const DECOR: Record<string, [string, number, number, number, number][]> = {
  b: [],
  G: [['#6b3b3f', 1, 1, 14, 14], ['#9fd6ff', 2, 2, 12, 12], ['#e3f5ff', 3, 9, 2, 2], ['#e3f5ff', 5, 7, 2, 2], ['#e3f5ff', 7, 5, 2, 2], ['#6b3b3f', 7, 2, 1, 12], ['#6b3b3f', 2, 7, 12, 1]],
  C: [['#1d1409', 1, 2, 14, 14], ['#b57a30', 2, 3, 12, 4], ['#cf9343', 2, 3, 12, 1], ['#a86f2a', 2, 8, 12, 7], ['#c48a3b', 2, 8, 12, 1], ['#e9e9ee', 7, 6, 2, 4]],
};

type Look = {skin: string; hair: string; shirt: string; pants: string};
const LOOKS: Look[] = [
  {skin: '#c58c67', hair: '#3a2415', shirt: '#22a7a7', pants: '#3a3f9e'},
  {skin: '#f0c39b', hair: '#c9762b', shirt: '#6fa552', pants: '#6b4a31'},
  {skin: '#8a5a3c', hair: '#17110d', shirt: '#d35f5f', pants: '#2c3150'},
  {skin: '#e8b48c', hair: '#f0d264', shirt: '#a561a3', pants: '#343a4a'},
];
type Walker = {x: number; y: number; vy: number; look: Look | null; phase: number; fuse: number};
type Bit = {x: number; y: number; vx: number; vy: number; life: number; color: string; size: number; float?: boolean; drift?: boolean};

export class MineWorld {
  tiles = loadTiles();
  icons = Object.fromEntries(ITEMS.map((item) => {
    const image = new Image();
    image.src = icon(item);
    return [item, image];
  })) as Record<Item, HTMLImageElement>;
  drops: {item: Item; x: number; y: number; vy: number; age: number}[] = [];
  grid = dig();
  /** Distance de chaque case à l'air libre relié à la surface : 0 dans l'air, 1 pour un bloc qu'on peut casser. */
  far: number[][] = [];
  cam = 0;
  target = 0;
  deepest = 0;
  looted = false;
  press: {x: number; y: number} | null = null;
  view = 'falsefalse';
  walkers: Walker[] = [];
  bits: Bit[] = [];
  gone: {c: number; r: number; at: number}[] = [];
  dig: {c: number; r: number; done: number} | null = null;
  hover: {x: number; y: number} | null = null;
  t = 0;
  next = 0;
  count = 0;
  open = 0;
  love = 0;
  flag = new Image();

  constructor(private emit: (s: Signal) => void) {
    this.flag.src = '/img/rp-mark.svg';
    this.light();
    for (let i = 0; i < 260; i++) this.step(1 / 30);
  }

  solid(c: number, r: number) {
    const b = this.grid[r]?.[c];
    return b !== undefined && !'.bGCxLT'.includes(b);
  }

  floor(x: number) {
    const c = Math.max(0, Math.min(COLS - 1, Math.floor(x / B)));
    /* Au-dessus d'un puits, une trappe laisse passer les joueurs. */
    return !this.solid(c, 7) && this.solid(c, 8) ? GROUND + B : GROUND;
  }

  light() {
    const near = [[0, 1], [0, -1], [1, 0], [-1, 0]];
    this.far = this.grid.map((row) => row.map(() => 9));
    let edge: [number, number][] = [];
    for (let c = 0; c < COLS; c++) {
      if (this.grid[0][c] !== '.') continue;
      edge.push([0, c]);
      this.far[0][c] = 0;
    }
    for (let i = 0; i < edge.length; i++) {
      for (const [y, x] of near) {
        const [r, c] = [edge[i][0] + y, edge[i][1] + x];
        if (this.far[r]?.[c] !== 9 || !'.KV'.includes(this.grid[r][c])) continue;
        this.far[r][c] = 0;
        edge.push([r, c]);
      }
    }
    for (let d = 1; d < 6; d++) {
      const next: [number, number][] = [];
      for (const [er, ec] of edge) {
        for (const [y, x] of near) {
          if (this.far[er + y]?.[ec + x] !== 9) continue;
          this.far[er + y][ec + x] = d;
          next.push([er + y, ec + x]);
        }
      }
      edge = next;
    }
  }

  /** Descend ou remonte de quelques rangées. */
  look(rows: number) {
    this.target = Math.max(0, Math.min((DEPTH - ROWS) * B, this.target + rows * B));
  }

  get busy() {
    return this.dig !== null || this.press !== null || this.drops.length > 0 || this.bits.length > 0 || Math.abs(this.target - this.cam) > 0.5;
  }

  /** Commence à casser le bloc visé. Renvoie faux s'il n'y a rien à faire. */
  hit(x: number, screenY: number) {
    const y = screenY + this.cam;
    if (Math.abs(x - 152) < 12 && y > GROUND - 14 && y < GROUND) {
      this.love = 1.4;
      for (let i = 0; i < 5; i++) this.bits.push({x: 146 + i * 4, y: 98 - (i % 2) * 5, vx: 0, vy: -14 - i * 2, life: 1.2, color: '#ff3b4e', size: 3, float: true});
      this.emit({type: 'dog'});
      return true;
    }
    const c = Math.floor(x / B);
    const r = Math.floor(y / B);
    if (this.grid[r]?.[c] === 'K' && this.far[r][c] === 0 && !this.looted) {
      this.looted = true;
      this.burst(c * B + 8, r * B + 6, ['#5eeee3', '#fbd84a', '#d6fffb', '#d35f5f'], 60, 80);
      this.emit({type: 'chest'});
      return true;
    }
    if (!this.can(c, r)) return false;
    if (this.dig?.c !== c || this.dig.r !== r) this.dig = {c, r, done: 0};
    return true;
  }

  can(c: number, r: number) {
    return this.grid[r]?.[c] in HARD && this.far[r][c] === 1;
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
    this.cam += (this.target - this.cam) * Math.min(1, dt * 5);
    if (this.press && !this.dig) this.hit(this.press.x, this.press.y);
    const [up, down] = [this.target > 0, this.deepest * B > this.target + 8 * B && this.target < (DEPTH - ROWS) * B];
    if (this.view !== `${up}${down}`) {
      this.view = `${up}${down}`;
      this.emit({type: 'view', up, down});
    }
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
    /* Pétales du cerisier. */
    if (Math.random() < dt * 2.2) this.bits.push({x: Math.random() * 80, y: 74 + Math.random() * 6, vx: 4 + Math.random() * 6, vy: 9 + Math.random() * 5, life: 3.4, color: Math.random() < 0.5 ? '#f8d3e2' : '#e198b7', size: 1, drift: true});
    this.open += (wanted - this.open) * Math.min(1, dt * 9);
    this.love = Math.max(0, this.love - dt);
    for (const b of this.bits) {
      b.life -= dt;
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      if (b.drift) b.x += Math.sin(b.life * 4) * 0.25;
      else if (!b.float) b.vy += 190 * dt;
    }
    this.bits = this.bits.filter((b) => b.life > 0);
    /* L'objet tombe au sol, flotte un instant, puis file dans la barre. */
    this.drops = this.drops.filter((d) => {
      d.age += dt;
      d.vy += 260 * dt;
      const next = d.y + d.vy * dt;
      const below = this.grid[Math.floor((next + 5) / B)]?.[Math.floor(d.x / B)];
      if (d.vy > 0 && below !== '.') d.vy = 0;
      else d.y = next;
      if (d.age < 0.9) return true;
      this.emit({type: 'loot', item: d.item});
      return false;
    });
    if (this.dig) {
      const {c, r} = this.dig;
      const block = this.grid[r][c];
      this.dig.done += dt / HARD[block];
      if (Math.random() < 0.3) this.burst(c * B + 8, r * B + 8, this.shades(block), 1, 26);
      if (this.dig.done >= 1) {
        this.dig = null;
        /* Seul l'arbre repousse : les galeries restent ouvertes. */
        if (r < 7) this.gone.push({c, r, at: this.t + 12});
        this.grid[r][c] = '.';
        this.light();
        this.deepest = Math.max(this.deepest, r);
        const row = r - this.target / B;
        if (row >= 9 || row <= 1) this.look(row - 5);
        this.burst(c * B + 8, r * B + 8, this.shades(block), 14, 40);
        if (block !== 'L') this.drops.push({item: (block === 'g' ? 'd' : block) as Item, x: c * B + 8, y: r * B + 6, vy: -46, age: 0});
      }
    }
    this.gone = this.gone.filter(({c, r, at}) => {
      if (this.t < at || this.walkers.some((w) => Math.abs(w.x - c * B - 8) < 14 && w.y > r * B)) return true;
      this.grid[r][c] = MAP[r][c];
      this.light();
      return false;
    });
  }

  shades(block: string) {
    return {g: ['#74b352', '#866043'], d: ['#866043', '#79553a', '#966c4a'], L: ['#eeb6cd', '#f8d3e2', '#d683a6'], T: ['#3b2430', '#553747'], o: ['#fbd84a', '#7f7f7f'], u: ['#dd7747', '#5fa98c', '#7f7f7f'], p: ['#4d4d52', '#66666c'], D: ['#5eeee3', '#4d4d52']}[block] ?? ['#7f7f7f', '#8c8c8c', '#6f6f6f'];
  }

  draw(ctx: CanvasRenderingContext2D, k: number) {
    ctx.setTransform(k, 0, 0, k, 0, 0);
    ctx.imageSmoothingEnabled = false;
    const cam = Math.round(this.cam);
    ctx.translate(0, -cam);
    const first = Math.floor(cam / B);
    const last = Math.min(DEPTH, first + ROWS + 1);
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
    ctx.fillStyle = '#1c1a1f';
    ctx.fillRect(0, GROUND + 3, W, DEPTH * B);
    const back = (r: number, c: number) => {
      const b = this.grid[r][c];
      if (b === '.' && r === 7 && this.solid(c, 8)) {
        ctx.fillStyle = mix([150, 190, 240], [30, 30, 66]);
        ctx.fillRect(c * B, r * B, B, B);
      } else if (r > 6 && '.KV'.includes(b)) {
        const wall = this.tiles[r < 10 ? 'd' : r < 20 ? 's' : 'p'];
        if (wall.complete && wall.naturalWidth) ctx.drawImage(wall, c * B, r * B);
        ctx.fillStyle = 'rgb(10 8 14 / 72%)';
        ctx.fillRect(c * B, r * B, B, B);
        if (r === 7) {
          ctx.fillStyle = '#b97f79';
          ctx.fillRect(c * B, r * B, B, 3);
          ctx.fillStyle = '#e3b2ab';
          ctx.fillRect(c * B, r * B, B, 2);
        }
      }
      if (b === 'V') {
        for (let x = 0; x < B; x += 2) {
          const lift = Math.round(Math.sin(this.t * 1.6 + (c * B + x) * 0.3));
          ctx.fillStyle = ['#ff8a1f', '#f2660f', '#ffb23e'][Math.floor(hash(c * 9 + x + Math.floor(this.t * 1.5)) * 3)];
          ctx.fillRect(c * B + x, r * B + 6 + lift, 2, 10 - lift);
        }
      }
      const image = this.tiles[DECOR[b] ? 'b' : b];
      if (image?.complete && image.naturalWidth) ctx.drawImage(image, c * B, r * B);
      if (!DECOR[b]) return;
      ctx.fillStyle = 'rgb(38 14 22 / 45%)';
      ctx.fillRect(c * B, r * B, B, B);
      for (const [color, x, y, w, h] of DECOR[b]) {
        ctx.fillStyle = color;
        ctx.fillRect(c * B + x, r * B + y, w, h);
      }
    };
    for (let r = first; r < last; r++) for (let c = 0; c < COLS; c++) if ('bGCLT.KV'.includes(this.grid[r][c])) back(r, c);
    if (last > DEPTH - 3) this.chest(ctx, 8 * B, (DEPTH - 2) * B);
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
    for (let r = first; r < last; r++) {
      for (let c = 0; c < COLS; c++) {
        if (!'bGCLT.xKV'.includes(this.grid[r][c])) back(r, c);
        /* Loin d'une galerie, il fait noir : on découvre en creusant. */
        const dark = Math.max(0, Math.min(0.94, (this.far[r][c] - 2) * 0.3)) * Math.max(0, Math.min(1, (r - 9) / 3));
        if (!dark) continue;
        ctx.fillStyle = `rgb(9 8 13 / ${dark})`;
        ctx.fillRect(c * B, r * B, B, B);
      }
    }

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

    for (const d of this.drops) {
      const image = this.icons[d.item];
      if (!image.complete || !image.naturalWidth) continue;
      const size = (DROPS[d.item] ? 13 : 7) * Math.min(1, (0.9 - d.age) * 8);
      ctx.drawImage(image, d.x - size / 2, d.y - size / 2 + Math.sin(d.age * 9) * 1.2, size, size);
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
      const dusk = ctx.createLinearGradient(0, GROUND + B, 0, GROUND + 5 * B);
      dusk.addColorStop(0, `rgb(6 8 34 / ${night * 0.42})`);
      dusk.addColorStop(1, 'rgb(6 8 34 / 0)');
      ctx.fillStyle = dusk;
      ctx.fillRect(0, 0, W, GROUND + 5 * B);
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

    const aim = this.dig ?? (this.hover && {c: Math.floor(this.hover.x / B), r: Math.floor((this.hover.y + this.cam) / B)});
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

  chest(ctx: CanvasRenderingContext2D, x: number, y: number) {
    const glow = ctx.createRadialGradient(x + 8, y + 8, 2, x + 8, y + 8, 46);
    glow.addColorStop(0, `rgb(255 200 90 / ${0.4 + Math.sin(this.t * 3) * 0.08})`);
    glow.addColorStop(1, 'rgb(255 170 60 / 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(x - 40, y - 40, 96, 56);
    for (const [color, cx, cy, w, h] of DECOR.C) {
      if (color === '#e9e9ee' && this.looted) continue;
      ctx.fillStyle = color;
      ctx.fillRect(x + cx, y + cy - (this.looted && cy === 3 ? 5 : 0), w, h);
    }
    if (!this.looted) return;
    ctx.fillStyle = '#5eeee3';
    ctx.fillRect(x + 4, y + 5, 3, 3);
    ctx.fillStyle = '#fbd84a';
    ctx.fillRect(x + 8, y + 5, 4, 3);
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
