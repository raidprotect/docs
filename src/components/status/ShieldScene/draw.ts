import {GLYPHS, type Bonus, type ShieldSim} from './sim';

export type Segment = {color: string; /** Part remplie, de 0 à 1. */ fill: number; pulse?: boolean};
export type Scene = {segments: Segment[]; tone: string; /** Couleur des boucliers, null quand le bot est arrêté. */ shield: string | null};

const TURN = Math.PI * 2;
/** La toile dépasse de la scène, pour le spam qui arrive de loin. */
export const BLEED = 1.3;
const COLORS = ['#f0b232', '#ff7a6b', '#b98cff'];
const BONUS_COLOR = '#5fd39b';
const BURSTS = {block: '#fff', break: '#ff5c5c', bonus: BONUS_COLOR};

/** Icône d'un bonus : une croix, une double flèche ou deux boucliers. */
function icon(g: CanvasRenderingContext2D, bonus: Bonus, b: number): void {
    g.beginPath();
    if (bonus === 'repair') {
        g.moveTo(-b, 0);
        g.lineTo(b, 0);
        g.moveTo(0, -b);
        g.lineTo(0, b);
    } else if (bonus === 'wide') {
        g.moveTo(-b * 1.2, 0);
        g.lineTo(b * 1.2, 0);
        for (const way of [-1, 1]) {
            g.moveTo(way * b * 0.6, -b * 0.6);
            g.lineTo(way * b * 1.2, 0);
            g.lineTo(way * b * 0.6, b * 0.6);
        }
    } else {
        g.arc(0, 0, b, -0.9, 0.9);
        g.moveTo(-b * Math.cos(0.9), b * Math.sin(0.9));
        g.arc(0, 0, b, Math.PI - 0.9, Math.PI + 0.9);
    }
    g.stroke();
}

export function draw(g: CanvasRenderingContext2D, width: number, sim: ShieldSim, scene: Scene, now: number): void {
    const middle = width / 2;
    const R = middle / BLEED;
    const at = (angle: number, r: number): [number, number] => [middle + Math.cos(angle) * r * R, middle + Math.sin(angle) * r * R];
    const stroke = (r: number, from: number, to: number, width: number, color: string) => {
        g.beginPath();
        g.arc(middle, middle, r * R, from, to);
        g.lineWidth = width * R;
        g.strokeStyle = color;
        g.stroke();
    };
    g.clearRect(0, 0, width, width);
    g.lineCap = 'butt';

    for (const [r, alpha] of [[sim.arc, 0.09], [0.82, 0.05], [0.97, 0.03]]) stroke(r, 0, TURN, 0.005, `rgba(255, 255, 255, ${alpha})`);

    // Un segment par cluster, le premier en haut.
    const count = scene.segments.length;
    const slot = TURN / count;
    const space = Math.min(0.035, slot * 0.2);
    scene.segments.forEach(({color, fill, pulse}, i) => {
        const from = -Math.PI / 2 + i * slot + space;
        const to = from + slot - space * 2;
        const lost = sim.broken.has(i);
        g.globalAlpha = lost ? 0.35 : pulse ? 0.3 + 0.2 * Math.sin(now / 260 + i * 0.6) : 0.22;
        stroke(sim.ring, from, to, 0.085, lost ? '#6d6a80' : color);
        g.globalAlpha = 1;
        if (!lost && fill > 0) stroke(sim.ring, from, from + (to - from) * fill, 0.085, color);
    });

    g.lineCap = 'round';
    if (scene.shield) {
        // Vert pendant un bonus, puis clignote quand il se termine.
        const left = Math.max(sim.boost.wide, sim.boost.double);
        const boosted = left > 2 || (left > 0 && Math.floor(left * 5) % 2 === 0);
        for (const angle of sim.shields) {
            g.shadowColor = scene.tone;
            g.shadowBlur = 0.09 * R;
            stroke(sim.arc, angle - sim.half, angle + sim.half, 0.036, boosted ? BONUS_COLOR : scene.shield);
            g.shadowBlur = 0;
        }
    }

    // Le spam : des bulles de message.
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    for (const s of sim.spams) {
        const [x, y] = at(s.angle, s.r);
        const b = 0.125 * R;
        g.save();
        g.globalAlpha = Math.min(1, (s.from - s.r) / 0.08);
        g.translate(x, y);
        if (s.bonus) {
            // Rond, pour ne pas le confondre avec une bulle de spam.
            const size = b * (0.62 + Math.sin(now / 180) * 0.04);
            g.fillStyle = g.shadowColor = BONUS_COLOR;
            g.shadowBlur = b * 0.7;
            g.beginPath();
            g.arc(0, 0, size, 0, TURN);
            g.fill();
            g.shadowBlur = 0;
            g.strokeStyle = '#0d2419';
            g.lineWidth = b * 0.14;
            g.lineJoin = 'round';
            icon(g, s.bonus, b * 0.28);
            g.restore();
            continue;
        }
        g.rotate(Math.sin(now / 320 + s.angle * 5) * 0.12);
        g.fillStyle = COLORS[s.glyph];
        g.beginPath();
        g.roundRect(-b / 2, -b / 2, b, b * 0.84, b * 0.26);
        g.fill();
        g.beginPath();
        g.moveTo(-b * 0.3, b * 0.28);
        g.lineTo(-b * 0.32, b * 0.56);
        g.lineTo(0, b * 0.32);
        g.fill();
        g.fillStyle = '#120d1f';
        g.font = `700 ${b * 0.62}px system-ui, sans-serif`;
        g.fillText(GLYPHS[s.glyph], 0, -b * 0.06);
        g.restore();
    }

    for (const {angle, r, age, kind} of sim.bursts) {
        const t = age / 0.6;
        const out = 1 - (1 - t) ** 3;
        const [x, y] = at(angle, r);
        g.globalAlpha = 1 - t;
        g.fillStyle = BURSTS[kind];
        for (let i = 0; i < 9; i++) {
            const way = angle + (i / 8 - 0.5) * (kind === 'block' ? 2.6 : TURN);
            const far = out * (0.1 + (i % 3) * 0.035) * R;
            g.beginPath();
            g.arc(x + Math.cos(way) * far, y + Math.sin(way) * far, (1 - t) * 0.016 * R, 0, TURN);
            g.fill();
        }
        g.globalAlpha = 1;
    }
}
